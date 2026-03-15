# Implementation Status

## Current Branch

- `feature/member-a-backend-mvp`

## Completed

### Backend MVP

- Added an Express backend under `backend/`.
- Added local backend scripts and dependency management.
- Added backend environment template in `backend/.env.example`.
- Added backend runtime config in `backend/.env` for local development.
- Added centralized async error handling and app error utilities.
- Added request logging, JSON parsing, URL-encoded parsing, and CORS setup.
- Added a health endpoint: `GET /health`.

### AI Endpoints

- Implemented `POST /api/ai/explain`.
- Implemented `POST /api/ai/chat`.
- Implemented `POST /api/voice/process`.
- Added shared Bedrock text-model service.
- Added local deterministic fallback responses when AWS credentials are not configured.

### Quiz Endpoint

- Implemented `POST /api/quiz/generate`.
- Added quiz normalization so the frontend receives stable question shapes.
- Added fallback quiz generation if model output is missing or malformed.

### PDF Endpoints

- Implemented `POST /api/pdf/upload`.
- Implemented `POST /api/pdf/summarize`.
- Implemented `POST /api/pdf/ask`.
- Added PDF parsing and in-memory document metadata storage.
- Added handling for invalid or unreadable PDFs.

### Frontend Compatibility

- Updated frontend API parsing so it supports both direct payload responses and wrapped `{ success, data }` responses.
- Added root scripts to start backend from the main repo.
- Updated README with backend setup and local run instructions.
- Updated `.gitignore` to exclude backend local env and uploaded files.

## Already Tested

### Automated / Direct API Smoke Checks

- `GET /health` returns a valid success payload.
- `POST /api/ai/explain` returns `topic` and `explanation`.
- `POST /api/ai/chat` returns `answer`.
- `POST /api/voice/process` returns `question`, `answer`, and `textForSpeech`.
- `POST /api/quiz/generate` returns `topic`, `totalQuestions`, and a quiz array.
- `POST /api/pdf/upload` succeeds with a real sample PDF when sent with explicit `application/pdf` multipart content type.
- `POST /api/pdf/summarize` succeeds for an uploaded PDF.
- `POST /api/pdf/ask` succeeds for an uploaded PDF.
- `POST /api/pdf/summarize` correctly returns `404` for a missing `fileId`.
- Non-PDF upload attempts are rejected.

### Static Validation

- No reported editor errors in the main backend route files.
- No reported editor errors in `src/services/api.js`.
- Backend confirmed running locally on port `5000`.
- Frontend production build completed successfully.
- Built frontend was served locally on port `3000` and returned HTML successfully.
- Root `.env.local` was added for test mode with `REACT_APP_USE_MOCK=false` and `REACT_APP_API_URL=http://localhost:5000`.

## Still Needs Testing

### Frontend End-to-End Testing

- Manual browser click-through for Tutor page with `REACT_APP_USE_MOCK=false`.
- Manual browser click-through for Voice page with backend answers and browser speech flow.
- Manual browser click-through for Quiz page full generation and submit flow.
- Manual browser click-through for PDF page full upload -> summarize -> ask flow.
- Manual browser confirmation of mock fallback behavior when backend is stopped.

### API Contract Testing

- Validate all endpoints from the real React UI, not just direct API calls.
- Confirm frontend handles fallback responses consistently.
- Confirm large prompt inputs do not break response formatting.
- Confirm malformed request bodies return usable error messages.

### PDF-Specific Testing

- Upload a scanned/image-heavy PDF and confirm expected behavior.
- Upload a file renamed as `.pdf` but with invalid content and confirm graceful rejection.
- Upload a file near the 20MB limit.

## Latest Test Notes

- The backend passed direct endpoint tests for health, explain, chat, voice, quiz, upload, summarize, and ask.
- Real PDF flow was verified using a downloaded sample PDF.
- A PowerShell multipart upload sends a different MIME type by default, which triggered `Only PDF files are allowed`; this is a client-tooling quirk, not a frontend issue. Using explicit multipart type `application/pdf` succeeded.
- `npm run build` passed with warnings only.
- React dev server compiled successfully in this terminal environment, but it did not remain bound on a local port for reliable automated fetch checks. The production build was served instead and loaded successfully on `http://localhost:3000`.

### AWS / Bedrock Testing

- Test with valid AWS credentials configured.
- Verify Bedrock responses are returned instead of local fallback content.
- Confirm prompt outputs remain valid for frontend markdown rendering.
- Confirm quiz JSON generation remains parseable with real model output.

## Known Limitations

- No authentication or Cognito integration yet.
- No persistent database for chats, quizzes, or uploaded document metadata.
- PDF metadata is stored in memory, so restart clears uploaded file references.
- PDF extraction currently relies on local parsing, not Textract.
- Voice STT/TTS remains browser-side; backend only processes transcribed text.
- No rate limiting, request validation library, or production security hardening yet.

## Recommended Next Test Pass

1. Set root `.env` to real backend mode.
2. Start backend with `npm run start:backend`.
3. Start frontend with `npm start`.
4. Verify Tutor, Voice, Quiz, and PDF pages one by one.
5. Stop backend and confirm frontend falls back to mock mode without crashing.