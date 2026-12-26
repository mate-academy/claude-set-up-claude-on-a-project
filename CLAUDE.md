# CLAUDE.md

Small Express REST API (users + health check) with an in-memory store.

## Commands
- `npm run dev`: start on http://localhost:3000 with auto-reload
- `npm test`: run tests (`node --test`)
- `npm run lint`: ESLint; CI runs lint and tests on every push and PR

## Conventions
- Use CommonJS (`require` / `module.exports`), not ES modules.
- Write tests with `node:test`, `node:assert` and `supertest`; do not add Jest or Mocha.
- Routes access data only through functions in `db/store.js`, never their own arrays.
- Return errors as `res.status(code).json({ error: "message" })`.

## Architecture
- `server.js`: entry point, mounts routers and exports `app` (listens only when run directly).
- `routes/`: one router file per resource.
- `db/store.js`: in-memory data helper; data resets on restart.
- `tests/`: API tests that import `app`.
