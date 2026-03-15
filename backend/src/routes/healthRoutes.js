const express = require('express');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({
    status: 'OK',
    message: 'AI Study Assistant backend is running',
  });
});

module.exports = router;
