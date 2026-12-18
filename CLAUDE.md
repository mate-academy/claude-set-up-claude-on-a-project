# CLAUDE.md

Small Express REST API (users + health check) backed by an in-memory store.

## Commands

- `npm run dev` — start the API with auto-reload on http://localhost:3000
- `npm test` — run tests (Node's built-in `node:test` runner)
- `npm run lint` — ESLint; CI runs lint then test on Node 22, so both must pass

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import` / `export`).
- Write tests with `node:test`, `node:assert` and `supertest` in `tests/`, not Jest or Mocha.
- Routes never touch data directly: read and write through functions in `db/store.js`.
- Return errors as JSON `{ error: "message" }` with the matching status code (400 bad input, 404 not found).
- Do not read or edit `.env`; document new config keys in `.env.example` instead.

## Architecture

- `server.js` — builds the Express app, mounts routers, exports `app`; only calls `listen()` when run directly, so tests import `app` without opening a port.
- `routes/` — one router file per resource (`users.js`, `health.js`); a new resource gets its own file, mounted in `server.js`.
- `db/store.js` — in-memory data helper standing in for a database; data resets on restart.
