# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express (CommonJS, Node 22) REST API for users, used as the starter project for a Claude Code course.

## Commands

- `npm run dev` — start the API with `node --watch` on `http://localhost:3000` (`PORT` overrides)
- `npm test` — run all tests with Node's built-in runner (`node --test`)
- `node --test --test-name-pattern="404" tests/users.test.js` — run a single test by name
- `npm run lint` — ESLint (`eslint:recommended`, ESLint 8 with `.eslintrc.json`)

CI (`.github/workflows/ci.yml`) runs `npm run lint` then `npm test` on every push and PR; both must pass.

## Architecture

- `server.js` builds the Express app, mounts each router under its path (`/users`, `/health`), and exports `app`. It only calls `listen()` when run directly (`require.main === module`), so tests import `app` without opening a port.
- `routes/` — one file per resource, each exporting an `express.Router()`; register new routers in `server.js`.
- `db/store.js` — in-memory data access (resets on restart). Routes reach data only through its exported functions, never by touching the arrays directly.
- `tests/` — `node:test` + `node:assert` + `supertest` against the exported `app`. The store is shared module state across tests, so don't assume a fixed user count or IDs after a `POST`.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules — ESLint is set to `sourceType: "script"`.
- Use `node:test` and `node:assert`, not Jest or Mocha; don't add a test framework.
- Errors are returned as JSON `{ "error": "<message>" }` with the matching status (400 for invalid input, 404 for missing records); successful creates return 201.
- Parse route params explicitly (`Number(req.params.id)`) — the store compares IDs with `===`.
- Don't change app code unless asked: this repo's course task is configuring Claude Code (`CLAUDE.md`, `.claude/settings.json`, `NOTES.md`), not the API.
