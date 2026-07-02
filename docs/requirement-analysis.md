# Requirement Analysis

## Problem Statement

Build an internal support ticket management application where users can create, view, update, comment on, search, and progress tickets through a defined lifecycle with enforced status transitions.

## Core Entities

1. **User** — seeded only; used for assignee and comment author references
2. **Ticket** — primary work item with priority and status
3. **Comment** — discussion thread on a ticket

## Key Business Rules

### Status State Machine (mandatory)

| Current Status | Allowed Next Status |
|----------------|---------------------|
| Open | In Progress, Cancelled |
| In Progress | Resolved, Cancelled |
| Resolved | Closed |
| Closed | Terminal |
| Cancelled | Terminal |

Invalid transitions must be rejected at the API layer with HTTP 400.

### Validation

- Title and description required on create
- Priority must be enum value
- Comments must be non-empty
- User references must exist in database

## Assumptions

- No authentication UI in Core — default user ID 1 (Alice Admin) via `X-User-Id` header
- SQLite is sufficient for local persistence exercise
- Single-tenant internal tool (no multi-org support)

## Edge Cases

- Attempting to skip states (Open → Closed) — rejected
- Reopening closed/cancelled tickets — rejected
- Updating ticket fields does not change status (separate endpoint)
- Search matches title OR description (case-insensitive LIKE)
- Empty search returns all tickets (with optional status filter)

## Out of Scope (Core)

- Authentication and role-based access
- Pagination and sorting
- Email notifications
- File attachments
