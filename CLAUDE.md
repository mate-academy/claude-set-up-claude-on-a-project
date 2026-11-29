# CLAUDE.md

A small Express (Node.js, CommonJS) REST API exposing `/users` and `/health`.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with automatic restart.
- `npm test` — run all tests.
- `npm run lint` — check code with ESLint.

Both lint and tests must pass in CI.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules.
- Access data through `db/store.js` functions, not the underlying array directly.
- Create one router file per resource and mount it in `server.js`.
- Return JSON errors as `{ "error": "<message>" }` with appropriate HTTP status codes.
- Use `node:test`, `node:assert`, and `supertest`, not Jest or Mocha.
- Convert numeric URL parameters to numbers before store lookups.

## Architecture

- `server.js` — application entry point; mounts routers and exports `app` for testing without starting a server.
- `routes/` — one Express router per resource.
- `db/store.js` — in-memory data layer; state is shared within a process and resets on restart.
- `tests/` — API tests against the exported `app`.