# CLAUDE.md

Small Express API (users + health check) used as the starter project for the Claude Code course.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with auto-reload
- `npm test` — run tests (Node's built-in test runner + supertest)
- `npm run lint` — ESLint; must pass before committing (CI runs lint + test)

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import` / `export`).
- Use `node:test` and `node:assert` for tests, not Jest or Mocha; test the app through `supertest(app)`, never by starting a real server.
- Routes never touch data directly: read and write through functions in `db/store.js`.
- Error responses are JSON shaped `{ "error": "message" }` with the right status (400 bad input, 404 not found).
- Do not change app code when a task is only about Claude setup or docs.

## Architecture

- `server.js` — entry point: creates the Express app, mounts routes, exports `app`; only calls `listen()` when run directly.
- `routes/` — one file per resource (`users.js`, `health.js`), each exports an `express.Router()` mounted in `server.js`.
- `db/store.js` — in-memory data store; resets on every restart.
- `tests/` — one test file per resource, e.g. `tests/users.test.js`.
- Config comes from env vars (`PORT`); see `.env.example`. Never read or print `.env`.
