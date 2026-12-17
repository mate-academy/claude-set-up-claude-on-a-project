# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express REST API (users + health check) backed by an in-memory store, used as the starter project for a Claude Code course.
A small edit just for the diff

## Commands

- `npm run dev` — start the API on http://localhost:3000 with `node --watch` (port from `PORT` env var)
- `npm test` — run all tests with the built-in Node test runner (`node --test`)
- `node --test tests/users.test.js` — run one test file
- `node --test --test-name-pattern="404"` — run tests whose name matches a pattern
- `npm run lint` — ESLint (`eslint:recommended`); CI runs lint then test on Node 22, so both must pass

## Conventions

- CommonJS only: `require` / `module.exports`, not `import` / `export` (ESLint `sourceType` is `script`).
- Use double quotes and 2-space indentation, matching the existing files.
- Tests use `node:test` + `node:assert` + `supertest`, not Jest or Mocha. Import `app` from `../server` and call `request(app)`; never start a real server in tests.
- Route handlers never touch data directly — add or change functions in `db/store.js` and call them from the route.
- Error responses are JSON shaped `{ error: "<message>" }` with the matching status (400 for validation, 404 for missing records).
- Precede each route handler with a one-line comment in the form `// METHOD /path — what it does`.

## Architecture

- `server.js` builds the Express app, mounts one router per resource (`/users`, `/health`), and exports `app`. It only calls `listen()` when run directly (`require.main === module`), which is what lets tests import it.
- `routes/` holds one `express.Router()` file per resource; a new resource means a new file here plus an `app.use()` line in `server.js`.
- `db/store.js` is the single data-access layer: module-level arrays that reset on restart. Because state lives at module level, it is shared across all tests in one process — a `POST` in one test is visible to later tests.
- Config comes from environment variables; `.env.example` documents them. Never read or commit `.env`.
