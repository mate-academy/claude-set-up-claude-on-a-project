# CLAUDE.md

Express REST API (users + health check) with an in-memory store.

## Commands

- `npm run dev`: start on http://localhost:3000 (`PORT` overrides).
- `npm test`: all tests. Single test: `node --test --test-name-pattern="404" tests/users.test.js`.
- `npm run lint`. CI runs lint then tests on Node 22; both must pass.

## Conventions

- CommonJS only (`require` / `module.exports`), never `import` / `export`.
- Tests use `node:test` + `node:assert` + `supertest` against the exported `app`. Don't add another test framework.
- Route handlers never touch data directly; add a function in `db/store.js` instead.
- Errors: JSON `{ "error": "<message>" }`, 400 for invalid input, 404 for missing records.
- Unused params must be named `_`, `req`, `res` or `next` (only those are exempt from lint).

## Architecture

- `server.js` exports `app` and only calls `listen()` under `require.main === module`, so tests can import it without opening a port. Keep that guard.
- New resource = new router file in `routes/` + an `app.use()` line in `server.js`.
- Tests share one in-memory store per run, so users created in one test are visible to later tests.
- Config comes from env vars (see `.env.example`). Never read or commit `.env`.
