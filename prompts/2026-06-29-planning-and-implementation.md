# Prompt History — 2026-06-29 Planning Session

## Initial Request

User pasted the full JS AI Capability Exercise participant guide (Support Ticket Management System) and requested implementation plan.

## Prompt 1: Plan the project

> Implement the Support Ticket Management System exercise. Workspace is empty. Use React + Node.js + SQLite. Include all Cursor workflow artifacts.

**AI Response:** Generated structured plan with architecture, API design, phased implementation, and artifact layout.

**My refinement:** Confirmed Core-only scope, SQLite for simplicity, Cursor as primary tool.

## Prompt 2: Implement the plan

> Implement the plan as specified. Do NOT edit the plan file. Complete all todos.

**AI Actions:**
- Created git repo on `cursor/support-ticket-core`
- Scaffolded artifact folders and documentation templates
- Implemented backend with state machine, validation, SQLite
- Wrote integration tests
- Built React frontend with list/create/detail pages
- Completed lifecycle documentation

## Iteration: Test failures

After first test run, tests failed on database paths. Did not ask AI to fix blindly — traced error to `database.js` path resolution (`..` vs `../..`).

**Correction prompt (implicit):** Fixed paths in `initTestDb()` and `getDb()` to use `backend/` as parent from `backend/src/`.

## Key Decisions Made During Session

1. HTTP-based integration tests instead of custom Express router mocking
2. `allowedTransitions` returned in ticket detail response for UI
3. `X-User-Id` header for createdBy default (no auth UI)

## Files Referenced in Prompts

- Exercise participant guide (Support Ticket Management System)
- Plan file: `support_ticket_system_3a2dece4.plan.md`
- Sibling project: `/home/ranjeetkumar/TTN/Chat` for stack patterns
