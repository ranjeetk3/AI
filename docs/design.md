# Design Notes

## Architecture

Monorepo with React frontend and Express backend, communicating via REST JSON API. SQLite provides file-based persistence.

```
Browser (React) → Express API → better-sqlite3 → tickets.db
```

## Database Schema

See [`backend/db/schema.sql`](../backend/db/schema.sql).

- `users` — seeded agents and admins
- `tickets` — FK to users for `assignedTo` and `createdBy`
- `comments` — FK to tickets and users

Indexes on `tickets.status`, `tickets.assignedTo`, `comments.ticketId`.

## API Design Decisions

1. **Separate status endpoint** — `PATCH /api/tickets/:id/status` isolates state machine logic from field updates
2. **Allowed transitions in detail response** — frontend renders only valid action buttons
3. **Consistent error shape** — `{ error, field? }` for validation failures

## State Machine Implementation

Pure functions in `backend/src/services/ticketStateMachine.js`:
- `canTransition(from, to)` — boolean check
- `getAllowedTransitions(from)` — array for UI
- `assertValidTransition(from, to)` — throws with descriptive message

## Frontend Routing

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | TicketListPage | List, search, filter |
| `/tickets/new` | TicketCreatePage | Create form |
| `/tickets/:id` | TicketDetailPage | View/edit, status, comments |

## Error Handling

- API errors surfaced as red banners in UI
- Status transition errors shown separately from field update errors
- Loading states on list and detail pages
