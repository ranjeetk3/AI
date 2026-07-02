# Specification — Support Ticket Management System

## Entities

### User (seeded only)

| Field | Type | Notes |
|-------|------|-------|
| id | INTEGER PK | Auto-increment |
| name | TEXT | Required |
| email | TEXT | Unique |
| role | TEXT | `agent` or `admin` |

### Ticket

| Field | Type | Notes |
|-------|------|-------|
| id | INTEGER PK | Auto-increment |
| title | TEXT | Required |
| description | TEXT | Required |
| priority | TEXT | `Low`, `Medium`, `High`, `Critical` |
| status | TEXT | Default `Open` |
| assignedTo | INTEGER FK | Nullable, references users |
| createdBy | INTEGER FK | Required, references users |
| createdAt | TEXT | ISO timestamp |
| updatedAt | TEXT | ISO timestamp |

### Comment

| Field | Type | Notes |
|-------|------|-------|
| id | INTEGER PK | Auto-increment |
| ticketId | INTEGER FK | Required |
| message | TEXT | Required, non-empty |
| createdBy | INTEGER FK | Required |
| createdAt | TEXT | ISO timestamp |

## Status State Machine

```
Open         -> In Progress, Cancelled
In Progress  -> Resolved, Cancelled
Resolved     -> Closed
Closed       -> (terminal)
Cancelled    -> (terminal)
```

Invalid transitions return HTTP 400 with a descriptive error.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/users` | List all users |
| GET | `/api/tickets` | List tickets (`?search=&status=`) |
| POST | `/api/tickets` | Create ticket |
| GET | `/api/tickets/:id` | Ticket detail with comments |
| PATCH | `/api/tickets/:id` | Update title, description, priority, assignedTo |
| PATCH | `/api/tickets/:id/status` | Change status (state machine) |
| POST | `/api/tickets/:id/comments` | Add comment |
| GET | `/api/tickets/:id/transitions` | Allowed status transitions |

## UI Flows

1. **Ticket list** — search by keyword, filter by status, link to detail
2. **Create ticket** — form with title, description, priority, assignee
3. **Ticket detail** — view/edit fields, status action buttons, comment thread
4. **Error handling** — show API validation errors inline and as banners
