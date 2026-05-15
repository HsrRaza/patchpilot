# PatchPilot — Autonomous AI Code Refactoring Pipeline

PatchPilot is a full-stack AI-powered code refactoring web application designed as an autonomous pipeline for analyzing, refactoring, and verifying source code.

## 🚀 Features

- **Multi-Agent Pipeline**: Visualizes the steps from analysis to PR-style report generation.
- **AI-Powered Refactoring**: Uses Gemini AI (or mock fallback) to improve code quality.
- **Rule-Based Analysis**: Detects code smells, complexity, and security risks locally.
- **Quality Scoring**: Before/After quality scores with improvement percentage.
- **Interactive Diff**: Side-by-side comparison of original vs. refactored code.
- **Automated Tests**: Generates unit tests for the refactored code.
- **PR-Style Reports**: Detailed summaries of changes, benefits, and risks.
- **Refactoring History**: Tracks previous jobs using MongoDB (or in-memory fallback).

## 🛠 Tech Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Monaco Editor, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express, TypeScript, Mongoose, Gemini API, dotenv, CORS.

## 🏁 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Backend Setup
1. `cd backend`
2. `npm install`
3. Configure `.env` (optional: add `GEMINI_API_KEY` and `MONGO_URI`)
4. `npm run dev`

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. Configure `.env` (ensure `VITE_API_URL` points to backend)
4. `npm run dev`

## 🧪 Demo Flow
1. Open the dashboard.
2. Paste the sample JavaScript code into the editor.
3. Select "Readability" mode.
4. Click **Run Pipeline**.
5. Watch the agents process the code.
6. Review the results: Quality score, Diff, Tests, and Report.
7. Access previous refactors via the **History Panel**.

## 🔮 Future Scope
- Support for more languages (Go, Rust, C++).
- Integration with GitHub API to create real Pull Requests.
- Custom refactoring rules defined by users.
- Collaborative refactoring sessions.
