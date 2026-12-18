# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express REST API that manages users in an in-memory store. It is the starter app for the Claude Code course.

## Commands

- `npm run dev`: starts the API on http://localhost:3000 and restarts on file changes (`node --watch`).
- `npm test`: runs the tests with Node's built-in runner (`node --test`).
- `node --test tests/users.test.js`: runs one test file. Add `--test-name-pattern "<name>"` to run a single test.
- `npm run lint`: runs ESLint (`eslint:recommended`).

CI on push and on PRs runs `npm run lint` and then `npm test` on Node 22. Both must pass.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules. ESLint is set to `sourceType: "script"`.
- Use `node:test` and `node:assert` with `supertest` for tests, not Jest or Mocha. Test against the exported `app` and never start a real server.
- Route handlers read and write data only through `db/store.js`. Never touch the `users` array directly.
- Return errors as JSON in the form `{ error: "<message>" }`, with a matching status: 400 for invalid input, 404 for not found. A successful create returns 201.
- Put each new resource in its own file under `routes/` and mount it in `server.js` with `app.use("/<resource>", ...)`.

## Architecture

- `server.js` builds the Express app, applies `express.json()`, mounts the routers and exports `app`. It only calls `listen()` when run directly (`require.main === module`), which lets the tests import `app` without opening a port.
- `routes/*.js` each export an `express.Router()` for one resource (`users`, `health`).
- `db/store.js` is an in-memory stand-in for a database. Data resets when the process restarts, and its state is shared by every test in a run.
- The port comes from `process.env.PORT` and defaults to 3000. Nothing loads `.env` automatically because there is no dotenv package.
