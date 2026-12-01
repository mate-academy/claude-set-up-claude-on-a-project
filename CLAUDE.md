# CLAUDE.md

A small Express REST API for managing users, backed by an in-memory store.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with auto-reload
- `npm test` — run all tests (Node's built-in test runner)
- `npm run lint` — run ESLint; CI runs lint then tests on Node 22, so both must pass

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import` / `export`) — ESLint is set to `sourceType: "script"`.
- Write tests with `node:test`, `node:assert` and `supertest` in `tests/*.test.js`; do not add Jest, Mocha or other test frameworks.
- Route handlers never touch data directly — read and write only through functions exported from `db/store.js`.
- Send errors as JSON `{ "error": "<message>" }` with the right status (400 for bad input, 404 for not found); send 201 on create.

## Architecture

- `server.js` builds the app, mounts each router, and exports `app`; it only calls `listen()` when run directly, so tests import `app` without opening a port.
- `routes/` has one file per resource (`users.js`, `health.js`), each exporting an `express.Router()` mounted at `/<resource>` in `server.js`.
- `db/store.js` holds data in memory; it resets on every restart.
