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
- Frontend: React + TypeScript
- Backend: Node.js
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
2. Create frontend and backend folders.
3. Add environment variables for AWS, Cognito, and model access.
4. Run frontend and backend locally.
5. Deploy frontend to Vercel and backend to AWS.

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
