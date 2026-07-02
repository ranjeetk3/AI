# Acceptance Criteria — Core

Maps to exercise Core requirements.

- [x] A user can create a ticket via the UI
- [x] A user can view all tickets from the database
- [x] A user can open a ticket detail view
- [x] A user can update ticket fields and reassign
- [x] A user can add comments
- [x] Status changes only through valid transitions; invalid ones are rejected
- [x] Keyword search and status filter work
- [x] Data remains available after restart
- [x] Backend validation prevents invalid records
- [x] No secrets committed to the repo
- [x] State-machine integration tests pass

## Validation Criteria

- Create ticket without title → 400
- Create ticket with invalid priority → 400
- Invalid status transition → 400 with clear message
- Comment with empty message → 400
- Assign to non-existent user → 400

## Test Criteria

Integration tests must cover:
- Open → In Progress (valid)
- In Progress → Resolved (valid)
- Resolved → Closed (valid)
- Open → Cancelled (valid)
- In Progress → Cancelled (valid)
- Open → Closed (invalid)
- Resolved → Open (invalid)
- Closed → any (invalid)
- Cancelled → any (invalid)
