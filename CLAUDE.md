# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express REST API (users + health check) used as the starter project for the Claude Code course.

## Commands

- `npm run dev` — start the API with `node --watch` on http://localhost:3000 (port from `PORT`)
- `npm test` — run all tests (Node's built-in `node --test` runner, no Jest/Mocha)
- `node --test tests/users.test.js` — run one test file
- `node --test --test-name-pattern="returns 404"` — run tests whose name matches
- `npm run lint` — ESLint (`eslint:recommended`)

CI (`.github/workflows/ci.yml`, Node 22) runs `npm run lint` then `npm test` on every push and PR; both must pass.

## Conventions

- CommonJS only: `require` / `module.exports`, not `import` / `export` (ESLint is configured with `sourceType: "script"`).
- Route handlers access data only through functions exported from `db/store.js`; never touch the `users` array or another data source directly from a route.
- Errors are returned as JSON `{ error: "<message>" }` with the matching status code (400 for invalid input, 404 for missing resources); successful creates return 201.
- Tests use `node:test` + `node:assert` + `supertest` against the exported `app` — import `../server`, don't start a real server.
- Don't change app code unless asked: this repo's current task is the Claude Code setup (`CLAUDE.md`, `.claude/settings.json`, `NOTES.md`).

## Architecture

- `server.js` builds the Express app, mounts each router under its path (`/users`, `/health`), and exports `app`. It only calls `listen()` when run directly (`require.main === module`), which is what lets tests import it.
- `routes/` holds one `express.Router` file per resource. A new resource means a new file here plus an `app.use(...)` line in `server.js`.
- `db/store.js` is an in-memory store standing in for a database. State lives at module level, so it resets on restart but is **shared across all tests in the same file** — tests that create users affect later tests' data.
- Config comes from environment variables; `.env.example` documents them. Real values belong in `.env`, which is git-ignored.
