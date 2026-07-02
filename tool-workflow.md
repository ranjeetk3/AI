# AI Tool Workflow — Part A

## Primary AI Tool Used

**Cursor** (Agent mode with plan-first workflow)

## How I Provide Project Context to the Tool

- Created persistent context files in `tool-specific/cursor-workflow/` (`project-context.md`, `spec.md`, `acceptance-criteria.md`)
- Referenced the exercise requirements document at the start of the session
- Used a structured implementation plan before coding
- Pointed Cursor at sibling project patterns (`Chat/` monorepo) for stack conventions

## How I Use AI for Requirement Analysis

- Pasted the full exercise participant guide and asked for an implementation plan
- Broke Core vs Stretch scope before coding
- Documented entities, state machine rules, and API surface in `docs/requirement-analysis.md`
- Mapped acceptance criteria to test cases before implementation

## How I Use AI for Planning and Design

- Generated architecture diagram and phased implementation order in the plan
- Created `spec.md` with data model, API endpoints, and UI flows
- Ordered work: backend state machine + tests first, then frontend
- Tracked progress in `tasks.md` with checkboxes

## How I Use AI for Code Generation

- Scaffolded backend (Express, SQLite, routes) via Cursor Agent
- Generated React components and API client from the spec
- Used AI for boilerplate (package.json, Vite config) and focused manual review on state machine logic
- Iterated on error handling and validation after first-pass output

## How I Validate AI-Generated Code

- Ran integration tests (`npm test`) after backend implementation
- Manually tested invalid status transitions via API
- Verified README setup steps from a clean install
- Reviewed generated code for hardcoded secrets, missing validation, and duplicated state machine logic

## How I Use AI for Testing

- Asked AI to generate state-machine integration test cases covering valid and invalid transitions
- Used test failures to correct transition rules and HTTP status codes
- Documented test coverage and gaps in `docs/testing-notes.md`

## How I Use AI for Debugging

- Used AI to interpret test failures and trace validation middleware issues
- Documented at least one AI mistake and fix in `docs/debugging-notes.md`
- Re-ran tests after each fix to confirm regression safety

## How I Use AI for Code Review

- Self-review checklist in `docs/code-review-notes.md`
- Asked AI to check for security issues (no secrets, input validation, CORS)
- Verified frontend only shows valid transition buttons from API response

## What Information I Avoid Sharing Unnecessarily with AI Tools

- API keys, tokens, passwords, or production credentials
- Internal company URLs or private infrastructure details not needed for the exercise
- Personal identifiable information beyond fictional seed data
- `.env` file contents

## How I Would Reuse This Workflow in a Real Project

1. **Start with persistent context** — project-context.md, spec, acceptance criteria in repo
2. **Plan before code** — use plan mode for non-trivial features
3. **Spec-driven iteration** — update spec when requirements change, not just code
4. **Test critical business logic first** — state machine / auth / payments before UI polish
5. **Save prompt history** — dated files in `prompts/` for traceability
6. **Validate AI output** — never merge without tests and self-review
7. **Document debugging** — capture mistakes and fixes for team learning
