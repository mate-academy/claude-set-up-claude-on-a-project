# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express (CommonJS, Node 22) REST API for users, used as the starter project for a Claude Code course.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with `node --watch` (port from `PORT`)
- `npm test` — run all tests with the built-in `node:test` runner
- `node --test --test-name-pattern="404" tests/users.test.js` — run a single test by name
- `npm run lint` — ESLint (`eslint:recommended`); CI runs lint, then tests, on Node 22

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules: ESLint is set to `sourceType: "script"`.
- Write tests with `node:test` + `node:assert` + `supertest`, not Jest or Mocha. Import `app` from `../server` and call `request(app)`; never start a real server in tests.
- Route handlers access data only through functions exported by `db/store.js`; never touch the `users` array directly.
- Unused `req`, `res`, `next` or `_` arguments are allowed by the lint config; keep the standard Express handler signature.
- IDs are numbers. Routes convert req.params.id with Number() because the store compares with ===. Add a short note so new routes keep doing the same.
- Before finishing a change, run 'npm run lint' then 'npm test', the same order as CI.

## Architecture

- `server.js` builds the Express app, mounts one router per resource (`/users`, `/health`) and exports `app`. It only calls `listen()` when run directly (`require.main === module`), which is what lets tests import it.
- `routes/` holds one `express.Router()` file per resource. A new resource means a new file here plus an `app.use()` line in `server.js`.
- `db/store.js` is an in-memory store standing in for a database. Data resets on restart and is shared across all tests in one process, so tests must not assume exact user counts or IDs.
- Config comes from environment variables (`.env.example` documents them); `.env` holds real secrets and must not be read or committed.
