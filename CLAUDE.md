# CLAUDE.md

Small Express REST API (users + health check) backed by an in-memory store — the starter project for the Claude Code course.

## Commands

- `npm run dev` — start the API with auto-reload on http://localhost:3000
- `npm test` — run the tests (Node's built-in test runner + supertest)
- `npm run lint` — ESLint. CI runs lint, then tests, on Node 22 — both must pass before pushing.

## Architecture

- `server.js` — builds the Express app, mounts the routes, exports `app`. It only calls `listen()` when run directly (`require.main === module`); keep it that way so tests can import `app` without opening a port.
- `routes/` — one file per resource (`users.js` → `/users`, `health.js` → `/health`). Each exports an `express.Router()`; mount new route files in `server.js`.
- `db/store.js` — the only place that touches data. In-memory, resets on every restart. Routes call store functions; to add a query, add a function here rather than reaching into the array.
- `tests/` — `*.test.js` files that call the app through `supertest(app)`.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import` / `export`) — ESLint is set to `sourceType: "script"`.
- Use double quotes, semicolons and 2-space indentation, matching the existing files.
- Write tests with `node:test` and `node:assert`, not Jest or Mocha; don't add a test framework.
- Return errors as JSON `{ error: "<message>" }` with the matching status: 400 for invalid input, 404 for not found. A successful create returns 201.
- Never read or print `.env`. Read config from `process.env`, and add a placeholder for any new variable to `.env.example`.
