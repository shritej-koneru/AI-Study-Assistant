# AI Student Study Copilot

AI Student Study Copilot is a voice-enabled learning assistant that helps students understand concepts faster, summarize study material, and generate quizzes from notes and PDFs.

## Problem
Students often spend too much time searching for explanations, reviewing long notes, and finding practice questions.

## Solution
This project provides a personal AI tutor that supports:
- Text and voice question answering
- Concept explanations in simple language
- PDF and notes upload
- Automatic summarization
- Quiz generation
- Conversational follow-up support

## Core Features
- Voice Question Answering (STT -> AI -> TTS)
- AI Explanations (step-by-step, beginner-friendly)
- PDF/Notes Upload and Analysis
- Lecture/Notes Summarization
- Automatic Quiz Generation
- Conversational AI Tutor Context

## Tech Stack
- Frontend: React (JavaScript)
- Backend: Node.js + Express
- AI Models:
  - Amazon Nova 2 Lite (explanations, summarization, quiz generation)
  - Amazon Nova 2 Sonic (speech-to-text, text-to-speech)
- Cloud:
  - Frontend Hosting: Vercel
  - Backend and AI Services: AWS
  - Auth: Amazon Cognito
  - Storage: Amazon S3
  - OCR (scanned PDFs): Amazon Textract

## Proposed Architecture
User -> Frontend (React) -> Backend API (Node.js) -> Amazon Nova Services

- Nova 2 Lite: reasoning, summaries, quizzes
- Nova 2 Sonic: speech input/output

## Team Plan (3 Members, 2 Days)
- Member A: Backend + AWS + model integration
- Member B: Frontend + UI + voice UX
- Member C: Integration + QA + demo and submission

Priority flow:
1. Login
2. Upload PDF
3. Generate summary
4. Ask concept question
5. Generate quiz
6. Add voice and OCR fallback

## Getting Started
1. Clone the repository.
2. Install frontend dependencies: `npm install`
3. Install backend dependencies: `npm --prefix backend install`
4. Start backend: `npm run start:backend`
5. Start frontend in another terminal: `npm start`
6. Open `http://localhost:3000`

## Member A Backend MVP (Implemented)
The backend is implemented under `backend/` with these endpoints:

- `GET /health`
- `POST /api/ai/explain`
- `POST /api/ai/chat`
- `POST /api/voice/process`
- `POST /api/quiz/generate`
- `POST /api/pdf/upload`
- `POST /api/pdf/summarize`
- `POST /api/pdf/ask`

Response shape is compatible with existing frontend service calls.

### Backend Environment
Use `backend/.env.example` as reference:

- `PORT=5000`
- `FRONTEND_ORIGIN=http://localhost:3000`
- `AWS_REGION=us-east-1`
- `AWS_ACCESS_KEY_ID=`
- `AWS_SECRET_ACCESS_KEY=`
- `BEDROCK_MODEL_TEXT=amazon.nova-lite-v1:0`
- `MAX_PDF_SIZE_MB=20`

If AWS credentials are not provided, AI endpoints use deterministic local fallback responses so the app still works for demos.

### Frontend Integration Switch
In root `.env`:

- `REACT_APP_USE_MOCK=false`
- `REACT_APP_API_URL=http://localhost:5000`

If the backend is unreachable, frontend auto-falls back to mock mode.

## Environment Variables (Suggested)
- AWS_REGION
- AWS_ACCESS_KEY_ID
- AWS_SECRET_ACCESS_KEY
- BEDROCK_MODEL_TEXT
- BEDROCK_MODEL_SPEECH
- COGNITO_USER_POOL_ID
- COGNITO_CLIENT_ID
- S3_BUCKET_NAME

## Deliverables
- Working web app (text + voice + document workflow)
- GitHub repository with setup guide
- 3-minute demo video
- Devpost project description

## Future Improvements
- Personalized study plans
- Spaced repetition
- Performance analytics
- LMS integrations
- Mobile app

## License
MIT
