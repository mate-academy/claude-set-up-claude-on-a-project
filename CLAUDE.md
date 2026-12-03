# CLAUDE.md

A small Express REST API (users + health check) backed by an in-memory store; starter project for a Claude Code course.

## Commands

- `npm run dev` — start the API with auto-reload on http://localhost:3000 (`PORT` overrides)
- `npm test` — run all tests (`node --test`)
- `node --test tests/users.test.js` — run one file; add `--test-name-pattern="404"` to filter by name
- `npm run lint` — ESLint over the repo

CI (Node 22) runs `npm run lint` then `npm test`; both must pass.

## Conventions

- CommonJS only: `require` / `module.exports`, not `import` / `export`.
- Tests use `node:test` + `node:assert` + `supertest`, not Jest or Mocha. Import `app` from `../server` and call `request(app)`; never start a real server in tests.
- Routes never touch data directly; all reads/writes go through functions exported from `db/store.js`.
- Errors are JSON `{ "error": "<message>" }`: 400 for missing fields, 404 for not found. Successful creates return 201.

## Architecture

- `server.js` builds the app, mounts one router per resource, and exports `app`; it only calls `listen()` when run directly, so tests can import it.
- `routes/` has one `express.Router` file per resource. A new resource = a new file here + an `app.use("/<resource>", ...)` line in `server.js`.
- `db/store.js` is an in-memory array. Data resets on restart and is shared across tests in one process (a POST in one test is visible to later tests).
- Config comes from env vars, documented in `.env.example`. Never read or commit `.env`.
