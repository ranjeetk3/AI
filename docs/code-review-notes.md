# Code Review Notes

## Self-Review Checklist

| Area | Status | Notes |
|------|--------|-------|
| State machine only in backend | Pass | `ticketStateMachine.js` is single authority |
| Status updates isolated | Pass | Separate `PATCH /status` endpoint |
| Input validation at API | Pass | `validation.js` middleware |
| No secrets in repo | Pass | Only `.env.example` committed |
| Error responses consistent | Pass | `{ error, field? }` shape |
| FK constraints enabled | Pass | `PRAGMA foreign_keys = ON` |
| CORS configured | Pass | `FRONTEND_ORIGIN` env var |
| SQL injection prevention | Pass | Parameterized queries via better-sqlite3 |
| Frontend shows only valid transitions | Pass | Uses `allowedTransitions` from API |
| README setup works | Pass | Verified migrate + seed + dev |

## Items Reviewed

1. **ticketStateMachine.js** — transition map is complete and matches spec
2. **api.js routes** — status change never mixed with field update
3. **ticketRepository.js** — search uses parameterized LIKE
4. **TicketDetailPage.tsx** — status errors shown separately from save errors
5. **.gitignore** — excludes `.env`, `node_modules`, `*.db`

## Minor Observations (acceptable for Core)

- No request rate limiting
- No input length limits on title/description
- Default user ID hardcoded to 1 in frontend (by design for Core)

## Would Change With More Time

- Extract shared status/priority enums to a shared package or OpenAPI-generated types
- Add E2E tests for full UI flows
- Add request logging middleware for debugging
