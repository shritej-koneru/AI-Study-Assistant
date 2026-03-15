const express = require('express');
const multer = require('multer');
const path = require('path');
const { asyncHandler } = require('../utils/asyncHandler');
const { AppError } = require('../utils/errors');
const { askTextModel } = require('../services/textModel');
const { saveUploadedFile, getDocumentById } = require('../services/pdfStore');

const router = express.Router();

const maxFileSizeMB = Number(process.env.MAX_PDF_SIZE_MB || 20);
const upload = multer({
  dest: path.join(process.cwd(), 'uploads'),
  limits: { fileSize: maxFileSizeMB * 1024 * 1024 },
});

router.post('/api/pdf/upload', upload.single('file'), asyncHandler(async (req, res) => {
  const file = req.file;
  if (!file) {
    throw new AppError('PDF file is required', 400);
  }

  if (file.mimetype !== 'application/pdf') {
    throw new AppError('Only PDF files are allowed', 400);
  }

  const doc = await saveUploadedFile(file);

  res.json({
    fileId: doc.fileId,
    filename: doc.filename,
    pages: doc.pages,
    wordCount: doc.wordCount,
  });
}));

router.post('/api/pdf/summarize', asyncHandler(async (req, res) => {
  const { fileId } = req.body || {};
  if (!fileId || !String(fileId).trim()) {
    throw new AppError('fileId is required', 400);
  }

  const doc = getDocumentById(String(fileId));
  if (!doc) {
    throw new AppError('Document not found. Please upload again.', 404);
  }

  const text = doc.text?.slice(0, 12000) || '';
  if (!text) {
    throw new AppError('Could not read text from this PDF.', 400);
  }

  const summary = await askTextModel(
    [
      `Summarize this study material from ${doc.filename}.`,
      'Return markdown with:',
      '- Main topics',
      '- Important definitions',
      '- Key takeaways',
      '- Likely exam questions',
      '',
      text,
    ].join('\n'),
    'You are an exam-focused academic summarizer.'
  );

  res.json({ summary });
}));

router.post('/api/pdf/ask', asyncHandler(async (req, res) => {
  const { fileId, question } = req.body || {};
  if (!fileId || !String(fileId).trim()) {
    throw new AppError('fileId is required', 400);
  }
  if (!question || !String(question).trim()) {
    throw new AppError('question is required', 400);
  }

  const doc = getDocumentById(String(fileId));
  if (!doc) {
    throw new AppError('Document not found. Please upload again.', 404);
  }

  const contextText = doc.text?.slice(0, 10000) || '';
  const answer = await askTextModel(
    [
      `Answer this question using the uploaded notes: ${question}`,
      'If unsure, say what the notes likely imply.',
      'Keep answer concise and in markdown.',
      '',
      'Document context:',
      contextText,
    ].join('\n'),
    'You are a helpful study assistant answering from provided notes.'
  );

  res.json({ answer });
}));

module.exports = router;
