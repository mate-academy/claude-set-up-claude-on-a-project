# CLAUDE.md

Small Express REST API (Node 22, CommonJS) exposing `/users` and `/health`, backed by an in-memory store.

## Commands

- `npm run dev` — start the API with auto-reload on http://localhost:3000
- `npm test` — run the tests (Node's built-in `node:test` + supertest)
- `npm run lint` — ESLint; CI runs lint then tests, so both must pass

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import`/`export`).
- Routes never touch data directly: add a function to `db/store.js` and call it from the route.
- Errors are JSON `{ "error": "<message>" }` with the right status (400 bad input, 404 not found); successful creates return 201.
- Tests use `node:test` + `node:assert` + supertest against the exported `app`; do not add Jest/Mocha or start a real port.
- Every new or changed endpoint gets a test in `tests/`.

## Architecture

- `server.js` — builds the app, mounts routers, exports `app`; only calls `listen` when run directly.
- `routes/` — one Express router per resource (`users.js`, `health.js`), mounted in `server.js`.
- `db/store.js` — the only data access layer; data resets on restart.
- Config comes from env vars (`PORT`); see `.env.example`. Never read or edit `.env`.
