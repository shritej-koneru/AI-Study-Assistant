const express = require('express');
const { asyncHandler } = require('../utils/asyncHandler');
const { AppError } = require('../utils/errors');
const { askTextModel } = require('../services/textModel');
const { normalizeQuizItems } = require('../services/quizBuilder');

const router = express.Router();

function buildFallbackQuiz(topic, numQuestions) {
  return Array.from({ length: numQuestions }).map((_, i) => ({
    id: i + 1,
    type: i % 3 === 0 ? 'short_answer' : 'multiple_choice',
    question: `Question ${i + 1} about ${topic}`,
    options: i % 3 === 0 ? undefined : ['A) Option A', 'B) Option B', 'C) Option C', 'D) Option D'],
    correct: i % 3 === 0 ? undefined : 'A) Option A',
    answer: i % 3 === 0 ? `Sample answer for ${topic}` : undefined,
    explanation: 'Review core concepts and key examples for this topic.',
  }));
}

router.post('/api/quiz/generate', asyncHandler(async (req, res) => {
  const { topic, content = '', numQuestions = 5 } = req.body || {};
  if (!topic || !String(topic).trim()) {
    throw new AppError('Topic is required', 400);
  }

  const count = Math.min(Math.max(Number(numQuestions) || 5, 3), 10);
  const prompt = [
    `Create exactly ${count} quiz questions for topic: ${topic}`,
    content ? `Use this optional source content:\n${content.slice(0, 3000)}` : 'No source content provided.',
    'Return ONLY valid JSON array where each item uses one of:',
    '{"id":number,"type":"multiple_choice","question":"...","options":["A)...","B)...","C)...","D)..."],"correct":"A)...","explanation":"..."}',
    '{"id":number,"type":"short_answer","question":"...","answer":"...","explanation":"..."}',
  ].join('\n\n');

  let quiz = buildFallbackQuiz(String(topic), count);

  try {
    const raw = await askTextModel(prompt, 'You generate exam-quality quizzes and follow output format exactly.');
    const jsonStart = raw.indexOf('[');
    const jsonEnd = raw.lastIndexOf(']');

    if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
      const parsed = JSON.parse(raw.slice(jsonStart, jsonEnd + 1));
      const normalized = normalizeQuizItems(parsed);
      if (normalized.length > 0) {
        quiz = normalized.slice(0, count);
      }
    }
  } catch (_err) {
    // fallback quiz is already prepared
  }

  res.json({
    topic: String(topic),
    totalQuestions: quiz.length,
    quiz,
  });
}));

module.exports = router;
