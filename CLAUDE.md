# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Small Express REST API (users + health check) backed by an in-memory store; used as the base project for the Claude Code course.

## Commands

- `npm run dev` — start the API with `node --watch` on http://localhost:3000 (`PORT` overrides)
- `npm test` — run all tests (Node's built-in `node --test`)
- `node --test tests/users.test.js` — run one test file; add `--test-name-pattern="POST /users"` to run a single test
- `npm run lint` — ESLint (`eslint:recommended`); CI runs lint then tests on Node 22, so both must pass

## Architecture

- `server.js` builds the Express app, mounts each router under its resource path (`/users`, `/health`), and exports `app`. It only calls `listen()` when run directly (`require.main === module`), so tests import `app` without opening a port — keep that guard.
- `routes/` holds one `express.Router()` file per resource. New resources get a new file here and an `app.use("/<resource>", ...)` line in `server.js`.
- `db/store.js` is the only data access layer: an in-memory array with seeded users that resets on every restart. Routes call store functions; they never hold or mutate data themselves.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules — ESLint is configured with `sourceType: "script"`.
- Write tests with `node:test` + `node:assert` + `supertest` against the exported `app`, not Jest/Mocha and not a running server. Tests live in `tests/`.
- Route errors return a status code with a JSON body `{ error: "<message>" }` (400 for missing required fields, 404 for unknown ids).
- Convert `req.params.id` to a number (`Number(...)`) before passing it to the store; store ids are numbers.
- Add new data operations as functions in `db/store.js` and export them, rather than accessing the `users` array from routes.
- Never read or commit `.env`; document new config keys in `.env.example` instead.
