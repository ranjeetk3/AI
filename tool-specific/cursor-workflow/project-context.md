# Project Context

## Overview

Support Ticket Management System — a full-stack exercise app for internal support ticket lifecycle management.

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Vite, React Router |
| Backend | Node.js 20+, Express 4 |
| Database | SQLite via better-sqlite3 |
| Tests | Node.js built-in test runner |

## Conventions

- ES modules (`"type": "module"`) in backend
- REST API under `/api/*`
- Consistent error shape: `{ "error": string, "field"?: string }`
- Status transitions enforced only on `PATCH /api/tickets/:id/status`
- No authentication in Core — `createdBy` defaults to user ID 1
- No secrets in repository — use `.env.example` only

## Folder Structure

```
AI/
├── frontend/          # React SPA
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── repositories/
│   │   └── middleware/
│   ├── db/            # schema.sql, seed.sql, migrate.js
│   └── test/
├── docs/
├── prompts/
└── tool-specific/cursor-workflow/
```

## Environment Variables

### Backend (`backend/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | API server port |
| `DATABASE_PATH` | `./data/tickets.db` | SQLite file path |
| `FRONTEND_ORIGIN` | `http://localhost:5173` | CORS allowed origin |

### Frontend (`frontend/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:3000` | Backend API base URL |
