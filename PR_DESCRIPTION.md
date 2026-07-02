## Summary

Implements the **Support Ticket Management System** (Core) for the JS AI Capability Exercise.

- **Backend:** Express REST API with SQLite persistence, input validation, and enforced ticket status state machine
- **Frontend:** React + TypeScript SPA with ticket list (search/filter), create form, detail view with status actions and comments
- **Tests:** 10 integration tests covering valid/invalid status transitions and validation
- **Artifacts:** Full Cursor workflow docs, prompt history, lifecycle notes, and Part A tool-workflow

## Project Option

Support Ticket Management System — Core (mandatory)

## Primary AI Tool

Cursor (Agent mode with plan-first workflow)

## Test Plan

- [x] `cd backend && npm test` — all 10 state machine integration tests pass
- [x] `npm run db:migrate && npm run db:seed` — database initializes with sample data
- [x] Backend starts on port 3000
- [x] Frontend builds with `npm run build`
- [x] Manual: create ticket, search, filter by status, update fields, valid status transition, invalid transition shows error, add comment
- [x] Restart backend — data persists in `backend/data/tickets.db`
- [x] No secrets in repository (only `.env.example`)

## Key Files

| Area | Path |
|------|------|
| State machine | `backend/src/services/ticketStateMachine.js` |
| API routes | `backend/src/routes/api.js` |
| Integration tests | `backend/test/ticket-state-machine.test.js` |
| Frontend pages | `frontend/src/pages/` |
| Cursor workflow | `tool-specific/cursor-workflow/` |
| Debugging notes | `docs/debugging-notes.md` |

## Setup

See [README.md](README.md) for full instructions.

```bash
# Backend
cd backend && cp .env.example .env && npm install && npm run db:migrate && npm run db:seed && npm run dev

# Frontend (separate terminal)
cd frontend && cp .env.example .env && npm install && npm run dev
```

## Notes

- Authentication intentionally omitted (Core scope)
- Default acting user is Alice Admin (id: 1)
- Stretch features (auth, pagination, Docker, OpenAPI) not included
