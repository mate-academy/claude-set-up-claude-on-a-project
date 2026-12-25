# CLAUDE.md

A small Express REST API for users (list, fetch, create) backed by an in-memory store.

## Commands

- `npm install` — install dependencies
- `npm run dev` — start the API with auto-reload on http://localhost:3000 (`PORT` overrides the port)
- `npm test` — run the tests (Node's built-in test runner + supertest)
- `npm run lint` — ESLint. CI runs lint, then tests, on every push, so both must pass before you commit.

## Conventions

- One file per resource in `routes/`, each exporting an `express.Router()`. Mount new routers in `server.js` under their path, e.g. `app.use("/users", usersRoutes)`.
- Route handlers never touch data directly. Read and write through the functions in `db/store.js`; add a function there when you need a new query.
- Errors are JSON with an `error` field and the right status: `400` for missing or invalid input, `404` when a record doesn't exist. A successful create returns `201`.
- Use CommonJS (`require` / `module.exports`), not ES modules. ESLint is set to `sourceType: "script"`.
- Write tests with `node:test`, `node:assert` and `supertest` against the exported `app`, one file per resource in `tests/`. Don't add Jest or Mocha.
- Never read or commit `.env`. New config goes in `.env.example` with placeholder values.

## Architecture

- `server.js` builds the app, mounts the routers and only calls `listen()` when run directly, so tests can import `app` without opening a port.
- `routes/` holds one router per resource (`users.js`, `health.js`).
- `db/store.js` is the in-memory data layer. It resets on every restart; nothing persists between runs.
