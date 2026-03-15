// src/services/api.js
// ─────────────────────────────────────────────────────────────────────────────
// MEMBER B  → Uses mock data automatically (works right now, no backend needed)
// MEMBER C  → Sets REACT_APP_USE_MOCK=false in .env to switch to real backend
//
// HOW IT WORKS:
//   - If REACT_APP_USE_MOCK=true  → calls mockData.js functions (offline, instant)
//   - If REACT_APP_USE_MOCK=false → calls real backend at REACT_APP_API_URL
//   - If backend is unreachable   → automatically falls back to mock + shows banner
//
// Member C only needs to change .env — zero code changes required.
// ─────────────────────────────────────────────────────────────────────────────

import {
  mockExplainTopic,
  mockChatMessage,
  mockUploadPDF,
  mockSummarizePDF,
  mockAskAboutPDF,
  mockGenerateQuiz,
  mockProcessVoice
} from '../mock/mockData';

const BASE_URL  = process.env.REACT_APP_API_URL    || 'http://localhost:5000';
const USE_MOCK  = process.env.REACT_APP_USE_MOCK   === 'true';

// ─── Real HTTP call helper ────────────────────────────────────────────────────
async function realApiCall(endpoint, method = 'GET', body = null) {
  const options = { method, headers: {} };

  if (body instanceof FormData) {
    options.body = body;
  } else if (body !== null) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, options);
  const data     = await response.json();

  if (!response.ok) throw new Error(data.error || `HTTP ${response.status}`);

  // Accept both backend styles:
  // 1) direct payload: { answer: '...' }
  // 2) envelope payload: { success: true, data: {...} }
  if (data && typeof data === 'object' && 'success' in data && 'data' in data) {
    return data;
  }

  return { success: true, data };
}

// ─── Smart wrapper: tries real, falls back to mock ───────────────────────────
async function apiCall(endpoint, method, body, mockFn) {
  if (USE_MOCK) return mockFn();

  try {
    return await realApiCall(endpoint, method, body);
  } catch (err) {
    console.warn(`[API] Backend unreachable (${err.message}), falling back to mock`);
    // Signal to UI that mock is being used
    return { ...(await mockFn()), _usingMock: true };
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPORTED FUNCTIONS — Member B uses these everywhere
// ─────────────────────────────────────────────────────────────────────────────

export async function explainTopic(topic, level = 'undergraduate') {
  return apiCall(
    '/api/ai/explain', 'POST', { topic, level },
    () => mockExplainTopic(topic)
  );
}

export async function sendChatMessage(messages, question) {
  return apiCall(
    '/api/ai/chat', 'POST', { messages, question },
    () => mockChatMessage(question)
  );
}

export async function uploadPDF(file) {
  return apiCall(
    '/api/pdf/upload', 'POST', (() => { const f = new FormData(); f.append('file', file); return f; })(),
    () => mockUploadPDF(file)
  );
}

export async function summarizePDF(fileId, filename = '') {
  return apiCall(
    '/api/pdf/summarize', 'POST', { fileId, filename },
    () => mockSummarizePDF(filename)
  );
}

export async function askAboutPDF(fileId, question) {
  return apiCall(
    '/api/pdf/ask', 'POST', { fileId, question },
    () => mockAskAboutPDF(question)
  );
}

export async function generateQuiz(topic, content = '', numQuestions = 5) {
  return apiCall(
    '/api/quiz/generate', 'POST', { topic, content, numQuestions },
    () => mockGenerateQuiz(topic, numQuestions)
  );
}

export async function processVoiceQuestion(transcribedText) {
  return apiCall(
    '/api/voice/process', 'POST', { transcribedText },
    () => mockProcessVoice(transcribedText)
  );
}

export async function checkHealth() {
  return apiCall('/health', 'GET', null, () => ({
    success: true,
    data: { status: 'MOCK', message: 'Running in mock mode' }
  }));
}
