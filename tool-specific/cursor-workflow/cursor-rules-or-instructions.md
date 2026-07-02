# Cursor Rules and Instructions

## Project Standards

1. **State machine is backend-only authority** — frontend may display allowed transitions from API but never bypass validation.
2. **Separate status updates** — use `PATCH /api/tickets/:id/status`, not the general update endpoint.
3. **Validation at API boundary** — reject invalid input before database writes.
4. **Error responses** — always `{ "error": "message" }` with appropriate HTTP status.
5. **No secrets** — never commit `.env`; only `.env.example` with placeholders.
6. **Tests required** — state machine integration tests must pass before marking Core complete.
7. **SQLite persistence** — data file at `backend/data/tickets.db`, gitignored.
8. **Minimal scope** — Core features only unless Stretch is explicitly requested.

## AI Usage Guidelines for This Project

- Read `project-context.md` and `spec.md` before generating code
- Update `tasks.md` checkboxes as work completes
- Save prompt iterations to `prompts/` with dates
- Document debugging sessions in `docs/debugging-notes.md`
- Self-review against `acceptance-criteria.md` before submission

## Code Style

- Match existing patterns in sibling TTN projects (Express + better-sqlite3)
- Prefer plain functions over heavy abstractions
- Use async/await sparingly — better-sqlite3 is synchronous
- Frontend: functional components, TypeScript interfaces for API types
