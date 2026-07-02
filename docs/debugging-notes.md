# Debugging Notes

## Issue 1: Test database path resolution

**Symptom:** Integration tests failed with `Cannot open database because the directory does not exist` and later `ENOENT: no such file or directory, open '.../AI/db/schema.sql'`.

**Root cause:** `database.js` used `path.join(__dirname, '..', '..', ...)` which resolved from `backend/src` up to the workspace root instead of `backend/`.

**Fix:** Changed paths to single `..` parent (`backend/data/`, `backend/db/`).

**Files changed:** `backend/src/database.js`

**Lesson:** When using `import.meta.url` for `__dirname` in nested source folders, count path segments carefully. Verify with a quick `console.log` of resolved paths during test setup.

## Issue 2: Test database directory not created

**Symptom:** `better-sqlite3` could not create database file.

**Fix:** Added `fs.mkdirSync(dataDir, { recursive: true })` in `initTestDb()` before opening the database.

## Issue 3: Frontend TypeScript build

**Symptom:** Initial concern about `import.meta.env` types.

**Fix:** Added `src/vite-env.d.ts` with `ImportMetaEnv` interface.

## AI Mistake

The initial AI-generated `database.js` used incorrect relative paths (`..`, `..` from `src/`). I caught this when tests failed on first run rather than accepting the generated paths without verification. This is documented as evidence of validating AI output through tests.
