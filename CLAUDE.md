# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express (CommonJS, Node 22) REST API with `/users` and `/health` endpoints, backed by an in-memory store.

## Commands

- `npm run dev`: start the API with auto-reload on http://localhost:3000 (`PORT` env overrides)
- `npm test`: run all tests (Node's built-in `node --test`, no Jest/Mocha)
- `node --test tests/users.test.js`: run one test file
- `node --test --test-name-pattern="404"`: run tests whose name matches
- `npm run lint`: ESLint (`eslint:recommended`)

CI (`.github/workflows/ci.yml`) runs `npm run lint` then `npm test` on Node 22; both must pass.

## Architecture

- `server.js` builds the Express app, mounts each router under its resource path, and exports `app`. It only calls `listen()` when run directly (`require.main === module`), so tests import `app` and drive it with `supertest` without opening a port.
- `routes/`: one file per resource, each exporting an `express.Router()`. Paths inside a router are relative to its mount point (`router.get("/:id")`, not `"/users/:id"`). New resources need a route file plus an `app.use(...)` line in `server.js`.
- `db/store.js`: the only data access layer. An in-memory array that resets on restart and is shared across tests in the same process (`POST` tests mutate it).

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES `import`/`export`; ESLint is configured with `sourceType: "script"`.
- Route handlers read and write data only through `db/store.js` functions; never touch the `users` array directly from a route.
- Errors are JSON `{ "error": "<message>" }` with the matching status (400 validation, 404 not found); successful creates return 201.
- Convert `req.params.id` with `Number(...)` before lookup; the store compares ids with `===`.
- Tests use `node:test` + `node:assert` + `supertest` against the exported `app`, in `tests/*.test.js`.
- Never read or commit `.env`; config examples belong in `.env.example`.
