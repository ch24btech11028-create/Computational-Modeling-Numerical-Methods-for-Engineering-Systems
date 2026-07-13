# Numerical Methods Assignments

Interactive React and FastAPI implementations for the CH2120 Numerical Methods assignments.

## Contents

- `assignment-2.pdf` - Assignment 2 brief.
- `CH2120-2025-Assignment 3.pdf` - Assignment 3 brief.
- `src/` - React/Vite interface and interactive visualizations.
- `backend/` - FastAPI service and Python numerical-method implementations.

The frontend uses `http://localhost:8000` for the backend by default. To use a
different backend URL, copy `.env.example` to `.env.local` and edit
`VITE_API_BASE_URL`.

## Run locally

Install the frontend dependencies:

```bash
npm install
```

Install the backend dependencies:

```bash
python3 -m pip install -r backend/requirements.txt
```

Start the backend in one terminal:

```bash
python3 -m uvicorn backend.app:app --reload --host 127.0.0.1 --port 8000
```

Start the frontend in another terminal:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Checks

```bash
npm run build
npm run lint
python3 -m compileall -q backend
```

GitHub Actions runs the same frontend and backend checks for pushes and pull requests.
