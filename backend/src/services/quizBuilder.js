function sanitizeQuestionId(value, index) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  return index + 1;
}

function normalizeQuizItems(rawItems) {
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    return [];
  }

  return rawItems.map((item, index) => {
    const type = item.type === 'short_answer' ? 'short_answer' : 'multiple_choice';
    const question = String(item.question || '').trim() || `Question ${index + 1}`;
    const explanation = String(item.explanation || '').trim();

    if (type === 'short_answer') {
      return {
        id: sanitizeQuestionId(item.id, index),
        type,
        question,
        answer: String(item.answer || 'No answer provided').trim(),
        explanation,
      };
    }

    const options = Array.isArray(item.options)
      ? item.options.map((opt) => String(opt).trim()).filter(Boolean)
      : [];

    const finalOptions = options.length >= 2 ? options : ['A) Option A', 'B) Option B', 'C) Option C', 'D) Option D'];
    const correct = finalOptions.includes(item.correct) ? item.correct : finalOptions[0];

    return {
      id: sanitizeQuestionId(item.id, index),
      type,
      question,
      options: finalOptions,
      correct,
      explanation,
    };
  });
}

module.exports = {
  normalizeQuizItems,
};
