# Support Ticket Management System

A full-stack support ticket application built for the JS AI Capability Exercise. Internal users create, update, comment on, search, and progress tickets through an enforced status lifecycle.

**Stack:** React + TypeScript (Vite) · Node.js + Express · SQLite

## Features (Core)

- Create, list, and view tickets
- Update ticket fields (title, description, priority, assignee)
- Status state machine with backend enforcement
- Keyword search and status filter
- Comment thread on tickets
- Input validation and error handling
- Integration tests for state machine rules

## Prerequisites

- Node.js 20+
- npm

## Quick Start

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

API runs at **http://localhost:3000**

### 2. Frontend

In a separate terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open **http://localhost:5173**

### 3. Run Tests

```bash
cd backend
npm test
```

## Database

- **Engine:** SQLite via `better-sqlite3`
- **File:** `backend/data/tickets.db` (created by migrate, gitignored)
- **Schema:** `backend/db/schema.sql`
- **Seed data:** `backend/db/seed.sql` (4 users, 3 sample tickets)

### Reset database

```bash
cd backend
rm -f data/tickets.db
npm run db:migrate
npm run db:seed
```

## Environment Variables

### Backend (`backend/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | API port |
| `DATABASE_PATH` | `./data/tickets.db` | SQLite file path |
| `FRONTEND_ORIGIN` | `http://localhost:5173` | CORS origin |

### Frontend (`frontend/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:3000` | Backend URL |

## Status State Machine

| From | Allowed To |
|------|------------|
| Open | In Progress, Cancelled |
| In Progress | Resolved, Cancelled |
| Resolved | Closed |
| Closed | *(terminal)* |
| Cancelled | *(terminal)* |

Invalid transitions return HTTP 400.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/users` | List users |
| GET | `/api/tickets` | List tickets (`?search=&status=`) |
| POST | `/api/tickets` | Create ticket |
| GET | `/api/tickets/:id` | Ticket detail + comments |
| PATCH | `/api/tickets/:id` | Update fields |
| PATCH | `/api/tickets/:id/status` | Change status |
| POST | `/api/tickets/:id/comments` | Add comment |

## Project Structure

```
AI/
├── backend/           # Express API + SQLite
├── frontend/          # React SPA
├── docs/              # Lifecycle artifacts
├── prompts/           # AI prompt history
├── tool-specific/     # Cursor workflow docs
├── tool-workflow.md   # Part A submission
└── PR_DESCRIPTION.md
```

## Security

- **No secrets in repo** — copy `.env.example` to `.env` locally
- `.env` and `*.db` files are gitignored

## AI Exercise Artifacts

This repository includes the full set of lifecycle artifacts required by the exercise:

- `tool-workflow.md` — Part A AI workflow documentation
- `tool-specific/cursor-workflow/` — persistent context, spec, tasks, acceptance criteria
- `prompts/` — dated prompt history
- `docs/` — requirement analysis, design, testing, debugging, review, reflection

## License

Internal exercise submission.
