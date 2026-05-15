# PatchPilot — Autonomous AI Bug Fixing & Refactoring Pipeline

> "Let AI autonomously detect, fix, and verify bugs — delivering production-ready patches faster and at lower engineering cost."

PatchPilot is a full-stack AI-powered code refactoring engine designed to streamline the software maintenance lifecycle. It autonomously detects code smells, applies patches, and verifies improvements with test-backed confidence.

## 🚀 Features

- **Autonomous Pipeline**: Step-by-step agent execution (Analysis, Smell Detection, Planning, Patching, Testing, Review).
- **Engineering Impact Metrics**: Quantify improvements with estimates on time/cost saved and patch confidence.
- **Offline CLI Scanner**: Fast, local code quality scans without requiring AI keys or databases.
- **Multi-Agent AI**: Uses Gemini 1.5 Flash (or local Mock AI) to fix complex logic errors.
- **Quality Benchmarking**: Real-time scoring using rule-based static analysis.
- **Dark & Light Mode**: Premium, adaptive UI that persists your preference.
- **Interactive Diff & Tests**: Verifiable patches with side-by-side comparisons and auto-generated unit tests.
- **PR-Style Reports**: Explainable AI outputs that highlight changes, benefits, and risks.

## 📈 Engineering Value
- **Ship bug-free faster**: Automate the tedious parts of the code review cycle.
- **Verifiable AI patches**: Every patch comes with an explainable report and unit tests.
- **Test-backed confidence**: Measure code health improvements with a transparent scoring system.

## 🛠 Tech Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Monaco Editor, Framer Motion.
- **Backend**: Node.js, Express, TypeScript, Mongoose, Gemini API, tsx.
- **CLI**: Node.js, TypeScript, tsx.

## 🏁 Getting Started

### Prerequisites
- Node.js (v20+)
- npm

### 🖥 Dashboard Setup
1. **Backend**:
   - `cd backend && npm install`
   - `.env` (optional): `GEMINI_API_KEY`, `MONGO_URI`
   - `npm run dev`
2. **Frontend**:
   - `cd frontend && npm install`
   - `npm run dev`

### ⌨️ CLI Usage
The CLI scanner works fully offline and provides quick code quality metrics directly in your terminal.

```bash
cd backend
npm run scan -- ../frontend/src
```

**Example Output:**
```text
PatchPilot CLI — Code Quality Scan
Files Scanned: 18
Lines of Code: 2,140
Quality Score: 74/100
Estimated Time Saved: 4.8 hrs
Estimated Cost Saved: ₹3,840
Patch Confidence: 86%
```

## 🧪 Demo Flow
1. Open the dashboard (Default: Dark Mode).
2. Click **Load Sample Code** in the input panel.
3. Click **Launch Pipeline**.
4. Observe the **Execution Pipeline** as agents analyze and patch the code.
5. Review the **Engineering Impact Metrics** section to see estimated savings.
6. Toggle **Light Mode** using the sun/moon icon in the header.
7. Run the **CLI Scanner** in your terminal to see the offline metrics.

## ⚖️ Safety & Defaults
- **Mock Mode**: If no AI key is found, PatchPilot uses high-fidelity mock data for demonstrations.
- **Local Storage**: If no MongoDB is connected, PatchPilot defaults to in-memory storage for refactoring history.
