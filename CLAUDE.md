# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Starter Express API (CommonJS, Node 22 in CI) with a users resource and a health check, backed by an in-memory store.

## Commands

- `npm run dev` — start the API with `node --watch` on http://localhost:3000 (`PORT` env overrides)
- `npm test` — run all tests with the built-in `node --test` runner
- `node --test tests/users.test.js` — run a single test file; add `--test-name-pattern="<name>"` to run one test
- `npm run lint` — ESLint (`eslint:recommended`). CI runs lint then test, so both must pass

## Architecture

- `server.js` builds the Express `app`, mounts routers (`/users`, `/health`), and exports `app`. It only calls `listen` when run directly (`require.main === module`), so tests import `app` without opening a port.
- `routes/` — one router file per resource, mounted in `server.js`.
- `db/store.js` — in-memory data store (resets on restart). Routes access data only through its exported functions.
- `tests/` — `node:test` + `supertest` against the exported `app`.

## Conventions

- CommonJS (`require` / `module.exports`), not ES modules — ESLint is configured with `sourceType: "script"`.
- Routes never touch data directly; add data access as functions in `db/store.js` and call them from the route.
- Error responses use the shape `{ error: "message" }` with the appropriate status (400 validation, 404 not found).
- New resources get their own file in `routes/`, mounted in `server.js`, with tests in `tests/<resource>.test.js` using `supertest`.
- Unused args are only lint-exempt if named `_`, `req`, `res`, or `next`.
