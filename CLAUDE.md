# CLAUDE.md

A small Express REST API (users + health check) with an in-memory store, used as the starter project for the Claude Code course.

## Commands

- `npm run dev`: start the API on http://localhost:3000 with `node --watch` (restarts on file changes). `PORT` overrides the port.
- `npm test`: run all tests with Node's built-in runner (`node --test`, picks up `tests/*.test.js`).
- `node --test --test-name-pattern="404" tests/users.test.js`: run a single test by name.
- `npm run lint`: ESLint (`eslint:recommended`). CI runs lint then tests on Node 22; both must pass.

## Conventions

- CommonJS only: `require` / `module.exports`, not `import` / `export` (ESLint parses files as `sourceType: "script"`).
- Tests use `node:test` + `node:assert` + `supertest` against the exported `app`. Don't add Jest, Mocha or another test framework.
- Route handlers never touch data directly; they call functions in `db/store.js`. Add a store function when a route needs new data access.
- Errors are returned as JSON `{ "error": "<message>" }` with the matching status (400 for invalid input, 404 for missing records).
- Unused-arg lint warnings are suppressed only for `_`, `req`, `res`, `next`; name unused parameters accordingly.

## Architecture

- `server.js` builds the Express app, mounts each router under its resource path (`/users`, `/health`), and exports `app`. It only calls `listen()` when run directly (`require.main === module`), so tests import `app` without opening a port. Keep that guard.
- `routes/`: one file per resource, each exporting an `express.Router()`. A new resource means a new file here plus an `app.use()` line in `server.js`.
- `db/store.js`: in-memory array standing in for a database. Data resets on restart, and tests share the same store within a run, so tests that create users change what later tests see.
- Config comes from environment variables (see `.env.example`); real values live in `.env`, which must not be read or committed.
