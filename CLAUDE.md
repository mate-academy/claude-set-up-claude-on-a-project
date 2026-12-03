# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Small Express 4 REST API (users + health check) with an in-memory data store; the starter project for a Claude Code course.

## Commands

- `npm run dev` — start the API with `node --watch` on http://localhost:3000 (`PORT` overrides)
- `npm test` — run all tests (Node's built-in `node:test` runner, no Jest/Mocha)
- `node --test tests/users.test.js` — run one test file
- `node --test --test-name-pattern="404"` — run tests whose name matches a pattern
- `npm run lint` — ESLint 8 (`eslint:recommended`); CI runs lint then tests on Node 22

## Conventions

- CommonJS only: `require` / `module.exports`, not `import` / `export` (ESLint is configured with `sourceType: "script"`).
- Routes never touch data directly; read and write through the functions exported by `db/store.js`, and add a new store function rather than exporting the array.
- Error responses are JSON shaped `{ error: "<message>" }` with the matching status (400 for validation, 404 for missing).
- URL params are strings: convert ids with `Number(req.params.id)` before calling the store.
- Each handler gets a one-line comment above it: `// METHOD /path — what it does`.
- Tests use `supertest` against the exported `app` (`require("../server")`) and `node:assert`; never start a real server in tests.

## Architecture

- `server.js` builds the Express app, mounts one router per resource (`/users`, `/health`), and exports `app`. It only calls `listen()` when run directly (`require.main === module`), which is what lets tests import it.
- `routes/` holds one file per resource, each exporting an `express.Router()`. A new resource means a new file here plus an `app.use(...)` line in `server.js`.
- `db/store.js` is a module-level in-memory array standing in for a database. State resets on restart but is **shared across all tests in one process**, so tests must not assume exact user counts or IDs after a `POST`.
