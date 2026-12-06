# CLAUDE.md

Express API (users + health) on an in-memory store.

## Commands

- `npm run dev` — server with auto-reload
- `npm test` — all tests
- `npm run lint` — ESLint

## Conventions

- Use `require` / `module.exports`, not ESM `import` (ESLint is `sourceType: "script"`).
- Use `db/store.js` functions in routes, not direct data access.
- Use `{ error: "<message>" }` JSON for 400/404 responses, not plain text.
- Use `node:test` + `node:assert` + `supertest(app)` in `tests/`, not Jest or a live port.

## Architecture

- `server.js` — entry point; mounts routers, exports `app`, calls `listen()` only under `require.main === module`.
- `routes/` — one Router per resource, mounted in `server.js`.
- `db/store.js` — sole data layer; in-memory, resets on restart.
