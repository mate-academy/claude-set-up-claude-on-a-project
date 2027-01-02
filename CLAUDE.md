# CLAUDE.md

Small Express REST API for users and health checks, backed by an in-memory store.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with auto-reload
- `npm test` — run all tests; for one file: `node --test tests/users.test.js`
- `npm run lint` — run ESLint

CI runs lint and tests, so run both before calling a change done.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import` / `export`).
- Read and write data through functions in `db/store.js`, not directly in route files.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- Return errors as `{ error: "message" }` with a matching status code, not as plain text.

## Architecture

- `server.js` — entry point: mounts the routes and exports `app`. It only listens when run directly, so tests can import `app` without opening a port.
- `routes/` — one file per resource. Mount each new one in `server.js`.
- `db/store.js` — the only data layer. Data resets on every restart.
- `.env` is not loaded automatically; pass variables in the shell, e.g. `PORT=4000 npm run dev`.
