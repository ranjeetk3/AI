# Testing Notes

## Automated Tests

Location: `backend/test/ticket-state-machine.test.js`

Runner: `node --test` (Node.js built-in)

### Coverage

| Test | Type | Result |
|------|------|--------|
| Open → In Progress | Valid transition | Pass |
| In Progress → Resolved | Valid transition | Pass |
| Resolved → Closed | Valid transition | Pass |
| Open → Cancelled | Valid transition | Pass |
| In Progress → Cancelled | Valid transition | Pass |
| Open → Closed | Invalid transition | Pass (400) |
| Resolved → Open | Invalid transition | Pass (400) |
| Closed → any | Terminal state | Pass (400) |
| Cancelled → any | Terminal state | Pass (400) |
| Create without title | Validation | Pass (400) |

### Test Setup

- Uses isolated SQLite database at `backend/data/test-tickets.db`
- HTTP integration via in-process Express server
- Schema and seed applied before each test suite

## Manual Testing Performed

- [x] Create ticket via UI
- [x] List tickets with search and status filter
- [x] View ticket detail
- [x] Update title, description, priority, assignee
- [x] Valid status transitions via action buttons
- [x] Invalid transition shows error banner
- [x] Add comments to ticket
- [x] Data persists after backend restart

## Gaps (acceptable for Core)

- No frontend unit tests
- No E2E browser automation (Playwright/Cypress)
- No load/performance testing
- Comment validation not covered by automated tests (only ticket create)

## How to Run

```bash
cd backend
npm test
```
