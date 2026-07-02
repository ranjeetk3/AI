# Reflection

## What Went Well

- **Spec-first approach** — creating `spec.md` and acceptance criteria before coding kept scope focused
- **Backend tests first** — state machine integration tests caught path bugs early
- **Familiar stack** — React + Express + SQLite matched patterns from other TTN projects, reducing setup friction
- **Clear separation** — status endpoint isolated from field updates made the state machine easy to test and reason about

## Trade-offs Made

| Decision | Trade-off |
|----------|-----------|
| SQLite over PostgreSQL | Simpler setup; less production realism |
| No auth in Core | Faster delivery; Stretch would add JWT |
| Default user ID 1 | No login UI; sufficient for exercise |
| Minimal CSS | Functional over polished; time saved for artifacts |
| Node test runner vs Jest | Zero extra test deps; fewer features |

## What I Would Improve

1. **Earlier test runs** — would have caught database path issues during initial codegen
2. **Prompt history during work** — save prompts incrementally, not at end
3. **Shared types** — generate TypeScript types from OpenAPI to avoid FE/BE drift
4. **E2E tests** — one Playwright test for create → transition → comment flow

## AI Workflow Learnings

- Plan mode helped structure work before coding
- Persistent context files (`project-context.md`, `spec.md`) improved codegen quality
- Always validate AI-generated paths, imports, and config with tests
- Document mistakes honestly — they demonstrate ownership, not weakness

## Core Completion Status

All Core acceptance criteria met. Stretch features (auth, pagination, Docker, OpenAPI) deferred intentionally to prioritize lifecycle artifacts.
