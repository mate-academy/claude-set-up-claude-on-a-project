# CLAUDE.md

Small Express REST API (users + health check) used as the starter project for the Claude Code course.

## Commands

- `npm run dev` — start the API with auto-reload on http://localhost:3000
- `npm test` — run the tests (Node's built-in `node:test` + `supertest`)
- `npm run lint` — ESLint; CI runs `lint` and `test` on every push and PR, so both must pass

## Conventions

- CommonJS only: use `require` / `module.exports`, not `import` / `export` (ESLint is set to `sourceType: "script"`).
- Routes never touch the `users` array directly — all data access goes through the functions in `db/store.js`.
- Validate request bodies in the route and return JSON errors in the form `{ error: "message" }` with the right status code (400 for bad input, 404 for not found).
- Every new or changed endpoint gets a test in `tests/` using `supertest` against the exported `app` — don't start a real server in tests.
- Never read or print `.env`; use `.env.example` to see which config keys exist.

## Architecture

- `server.js` — entry point: builds the Express `app`, mounts routers, and only calls `listen()` when run directly, so tests can `require` the app.
- `routes/` — one router file per resource (`users.js`, `health.js`), mounted in `server.js` under `/users` and `/health`.
- `db/store.js` — in-memory data store that stands in for a database; data resets on every restart.
