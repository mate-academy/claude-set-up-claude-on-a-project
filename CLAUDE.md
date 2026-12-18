# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Small Express REST API (users + health check) backed by an in-memory store, used as the base project for the Claude Code course.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with auto-restart (`node --watch`)
- `npm test` — run all tests (Node's built-in `node:test` runner)
- `node --test tests/users.test.js` — run one test file; add `--test-name-pattern="404"` to run a single test
- `npm run lint` — ESLint (`eslint:recommended`); CI runs lint then tests on Node 22, so both must pass

## Architecture

- `server.js` builds the Express app, mounts each router under its path (`/users`, `/health`), and exports `app`. It only calls `listen()` when run directly (`require.main === module`), so tests import `app` and drive it with supertest without opening a port.
- `routes/` holds one `express.Router` file per resource. A new resource gets its own file and is mounted in `server.js`.
- `db/store.js` is the only data access layer: plain functions over an in-memory array. Data resets on restart and is shared across tests in the same process, so tests must not assume exact counts or ids.

## Conventions

- CommonJS only: use `require` / `module.exports`, not `import` / `export` (ESLint is configured with `sourceType: "script"`).
- Route handlers read and write data through `db/store.js` functions, never by touching the `users` array directly.
- Errors are returned as JSON `{ error: "<message>" }` with the matching status (400 for bad input, 404 for not found); successful creates return 201.
- Tests use `node:test` + `node:assert` + `supertest`, not Jest or Mocha.
- Config comes from environment variables (`PORT`); never read or edit `.env` — use `.env.example` for documenting new variables.
