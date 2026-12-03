# CLAUDE.md

Small Express REST API (users + health check) backed by an in-memory store.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with auto-reload
- `npm test` — run all tests (Node's built-in runner, `node --test`)
- `npm run lint` — ESLint; CI runs lint then tests on every push and PR, so both must pass

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import` / `export`). ESLint parses files as scripts and will reject `import`.
- Routes never touch data directly: read and write through functions in `db/store.js`. To add a new kind of data, add a store function first.
- Write tests with `node:test`, `node:assert` and `supertest` against the exported `app`. Do not add Jest or Mocha, and do not start a real server in tests.
- Return errors as JSON `{ "error": "<message>" }` with the matching status code (400 bad input, 404 not found). Successful creates return 201.

## Architecture

- `server.js` — entry point: builds the Express app, mounts routers, and exports `app`. It only calls `listen()` when run directly, which is what lets tests import it.
- `routes/` — one router file per resource (`users.js` → `/users`, `health.js` → `/health`), mounted in `server.js`.
- `db/store.js` — in-memory data access. Data resets on every restart; there is no real database.
- `tests/` — API tests named `<resource>.test.js`.
