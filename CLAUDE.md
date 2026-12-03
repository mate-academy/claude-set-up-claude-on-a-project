# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express (CommonJS, Node 22) REST API for users, backed by an in-memory store. It's the starter project for a Claude Code course.

## Commands

- `npm run dev`: start the API on http://localhost:3000 (`node --watch`, restarts on change; `PORT` overrides the port)
- `npm test`: run all tests with the built-in `node --test` runner
- `node --test tests/users.test.js`: run one test file
- `node --test --test-name-pattern="404" tests/users.test.js`: run tests whose name matches (pass a file, not a directory)
- `npm run lint`: ESLint (`eslint:recommended`, `.eslintrc.json`)

CI (`.github/workflows/ci.yml`) runs `npm run lint` then `npm test` on Node 22. Both must pass.

## Architecture

- `server.js` builds the Express app, mounts each router under its path prefix, and exports `app`. It only calls `listen()` when run directly (`require.main === module`), so tests import `app` without opening a port.
- `routes/`: one file per resource (`users.js` → `/users`, `health.js` → `/health`). Each exports an `express.Router()` and is mounted in `server.js`.
- `db/store.js`: the only data-access layer. It holds a module-level in-memory array that resets on restart, and every test in a process shares it.
- `tests/`: `node:test` + `node:assert` + `supertest` against the exported `app`.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules. ESLint is set to `sourceType: "script"`.
- Use `node:test` and `node:assert` for tests, not Jest or Mocha. Test HTTP behavior through `supertest(app)`.
- Routes never touch data directly. Add or extend a function in `db/store.js` and call it from the route.
- For a new resource, add `routes/<resource>.js` and mount it in `server.js`. Don't add handlers to `server.js` itself.
- Send errors as JSON `{ "error": "<message>" }` with the matching status (400 validation, 404 not found). Send 201 for creates.
- Route params are strings. Convert them with `Number(req.params.id)` before looking them up in the store, which compares ids with `===`.
- Tests share the store's state, so don't write tests that assume an exact user count or fixed new ids.
- Config comes from `process.env` (see `.env.example`). Never read or commit `.env`.
