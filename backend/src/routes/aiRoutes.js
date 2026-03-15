const express = require('express');
const { asyncHandler } = require('../utils/asyncHandler');
const { AppError } = require('../utils/errors');
const { askTextModel } = require('../services/textModel');

const router = express.Router();

router.post('/api/ai/explain', asyncHandler(async (req, res) => {
  const { topic, level = 'undergraduate' } = req.body || {};
  if (!topic || !String(topic).trim()) {
    throw new AppError('Topic is required', 400);
  }

  const prompt = [
    `Explain this topic for a ${level} student: ${topic}`,
    'Return markdown with these sections:',
    '1) Definition',
    '2) Step-by-step breakdown',
    '3) Example',
    '4) Key points',
  ].join('\n');

  const explanation = await askTextModel(prompt, 'You are an AI tutor. Be clear, accurate, and concise.');
  res.json({ topic: String(topic), explanation });
}));

router.post('/api/ai/chat', asyncHandler(async (req, res) => {
  const { messages = [], question } = req.body || {};
  if (!question || !String(question).trim()) {
    throw new AppError('Question is required', 400);
  }

  const history = Array.isArray(messages)
    ? messages.slice(-8).map((m) => `${m.role || 'user'}: ${m.content || ''}`).join('\n')
    : '';

  const prompt = [
    'Conversation history:',
    history || 'No previous history',
    '',
    `New student question: ${question}`,
    'Answer in markdown and keep practical exam-focused guidance.',
  ].join('\n');

  const answer = await askTextModel(prompt, 'You are a study assistant helping with follow-up questions.');
  res.json({ answer });
}));

router.post('/api/voice/process', asyncHandler(async (req, res) => {
  const { transcribedText } = req.body || {};
  if (!transcribedText || !String(transcribedText).trim()) {
    throw new AppError('transcribedText is required', 400);
  }

  const answer = await askTextModel(
    `Student asked by voice: ${transcribedText}. Give a concise markdown answer.`,
    'You are a voice-first tutor. Keep explanations friendly and simple.'
  );

  const plain = answer.replace(/[#*_`>-]/g, '').replace(/\s+/g, ' ').trim();
  res.json({
    question: String(transcribedText),
    answer,
    textForSpeech: plain.slice(0, 500),
  });
}));

module.exports = router;
