
## 📁 Your File Structure

```
study-copilot-frontend/
│
├── public/
│   └── index.html                  ← HTML shell (don't touch)
│
├── src/
│   ├── index.js                    ← React entry (don't touch)
│   ├── App.js                      ← Tab navigation + layout
│   ├── App.css                     ← ALL styles
│   │
│   ├── components/
│   │   ├── MarkdownRenderer.js     ← Renders AI markdown as styled HTML
│   │   └── MockBanner.js           ← Banner shown in mock mode
│   │
│   ├── hooks/
│   │   └── useVoice.js             ← Microphone + text-to-speech (Chrome)
│   │
│   ├── mock/
│   │   └── mockData.js             ← Fake AI responses for offline dev
│   │
│   ├── pages/
│   │   ├── TutorPage.js            ← AI Chat Tutor
│   │   ├── VoicePage.js            ← Voice AI Tutor
│   │   ├── PDFPage.js              ← PDF Upload + Q&A
│   │   └── QuizPage.js             ← Quiz Generator + Player
│   │
│   └── services/
│       └── api.js                  ← API calls (auto-uses mock when backend offline)
│
├── .env                            ← REACT_APP_USE_MOCK=true
├── package.json
└── .gitignore
```

---


---

## 🤝 How Member C Connects the Backend

Member C only needs to change **one line** in `.env`:

```env
# Change this:
REACT_APP_USE_MOCK=true

# To this:
REACT_APP_USE_MOCK=false
```

Then restart with `npm start`. That's it — no code changes needed.

---

## 🔧 API Contract (for Member C)

These are the exact function signatures in `src/services/api.js`.
Member A's backend must match these request/response shapes:

```
POST /api/ai/explain
  Request:  { topic: string, level?: string }
  Response: { success: true, data: { explanation: string } }

POST /api/ai/chat
  Request:  { messages: [{role, content}], question: string }
  Response: { success: true, data: { answer: string } }

POST /api/pdf/upload
  Request:  FormData with field "file" (PDF)
  Response: { success: true, data: { fileId, filename, pages, wordCount } }

POST /api/pdf/summarize
  Request:  { fileId: string, filename?: string }
  Response: { success: true, data: { summary: string } }

POST /api/pdf/ask
  Request:  { fileId: string, question: string }
  Response: { success: true, data: { answer: string } }

POST /api/quiz/generate
  Request:  { topic: string, content?: string, numQuestions?: number }
  Response: { success: true, data: { quiz: [...], topic, totalQuestions } }

POST /api/voice/process
  Request:  { transcribedText: string }
  Response: { success: true, data: { answer: string, textForSpeech: string } }
```

---

## ⚠️ Common Issues

| Problem | Fix |
|---------|-----|
| `npm install` fails | Make sure Node.js is installed: `node --version` |
| Page is blank | Check browser console (F12) for red errors |
| Voice not working | Must use **Chrome** — click **Allow** for microphone |
| Yellow banner stays | That's mock mode — normal until Member C connects backend |
| Port 3000 in use | Close other terminals and retry `npm start` |
