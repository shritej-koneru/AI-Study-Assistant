const path = require('path');
const fs = require('fs/promises');
const pdfParse = require('pdf-parse');

const uploadsDir = path.join(process.cwd(), 'uploads');
const docs = new Map();

async function ensureUploadsDir() {
  await fs.mkdir(uploadsDir, { recursive: true });
}

function createFileId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

async function saveUploadedFile(file) {
  await ensureUploadsDir();

  const fileId = createFileId();
  const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
  const destName = `${fileId}-${safeName}`;
  const destPath = path.join(uploadsDir, destName);

  await fs.rename(file.path, destPath);

  let parsed;
  try {
    const raw = await fs.readFile(destPath);
    parsed = await pdfParse(raw);
  } catch (error) {
    await fs.unlink(destPath).catch(() => null);
    const parseError = new Error('Uploaded file is not a readable PDF');
    parseError.statusCode = 400;
    throw parseError;
  }

  const text = (parsed.text || '').trim();
  const wordCount = text ? text.split(/\s+/).length : 0;

  docs.set(fileId, {
    fileId,
    filename: file.originalname,
    path: destPath,
    text,
    pages: parsed.numpages || 0,
    wordCount,
    createdAt: Date.now(),
  });

  return docs.get(fileId);
}

function getDocumentById(fileId) {
  return docs.get(fileId) || null;
}

module.exports = {
  saveUploadedFile,
  getDocumentById,
};
