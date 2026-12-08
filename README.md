# ExamPrep — ডিপ্লোমা স্টাডি হাব

A modular TypeScript full-stack diploma study & exam preparation platform with a separated `backend/` (Express + Mongoose + Zod + Multer) and `frontend/` (Next.js App Router + Tailwind CSS + Shadcn UI).

## Structure

- `backend/` — Modular Express + TypeScript + MongoDB API (`user`, `auth`, `semester`, `subject`, `chapter`, `question`, `note`, `practical`, `progress`)
- `frontend/` — Next.js App Router + Tailwind CSS + Shadcn UI client with Bangla-first editorial typography and interactive chapter/question labs
- `scripts/run-all.mjs` — Zero-dependency root launcher that builds, seeds, or runs both separated apps with a single command

## Quick Start (One Command from `exam-prep/`)

```bash
pnpm install:all   # Installs backend and frontend dependencies
pnpm seed          # Seeds semesters, subjects, chapters, and questions
pnpm dev           # Runs backend (5000) + frontend (3000) together
pnpm build         # Builds both backend and frontend for production
pnpm start         # Runs both production servers with one command
```

## Separated Manual Setup

### 1. Backend
```bash
cd backend
pnpm install
# Configure backend/.env (see .env.example)
pnpm seed
pnpm dev
```
Backend runs at `http://localhost:5000` (API base: `http://localhost:5000/api/v1`).

### 2. Frontend
```bash
cd frontend
pnpm install
# Configure frontend/.env.local (see .env.local.example)
pnpm dev
```
Frontend runs at `http://localhost:3000`.

## Production Deployment (Docker Compose + Nginx)
1. Clone repository on server (`/opt/exam-prep`) and create `backend/.env` from `backend/.env.example` (never commit `.env`).
2. Sync chapter media into `backend/uploads/media/`.
3. Build & start containers:
```bash
docker compose up -d --build
```
   - Backend binds `127.0.0.1:4040` (`backend/uploads` mounted persistently).
   - Frontend binds `127.0.0.1:3040` with `NEXT_PUBLIC_API_URL` baked at build time.
4. Future updates after pushing to GitHub:
```bash
git pull origin main && docker compose up -d --build
```
