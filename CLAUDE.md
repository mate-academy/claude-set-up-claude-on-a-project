# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

The project: a small Express REST API (users + health check) backed by an in-memory store; the starter project for the Claude Code course.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with `node --watch` (auto-restarts on save; `PORT` env var overrides the port)
- `npm test` — run all tests with the built-in `node --test` runner
- `node --test --test-name-pattern="404" tests/` — run only the tests whose name matches
- `npm run lint` — ESLint (`eslint:recommended`, config in `.eslintrc.json`)

CI (`.github/workflows/ci.yml`) runs `npm run lint` then `npm test` on Node 22. Both must pass.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules: ESLint is set to `sourceType: "script"`.
- Route handlers read and write data only through the functions exported by `db/store.js`, never by touching the arrays directly.
- Report errors as JSON `{ "error": "<message>" }` with the matching status code (400 for bad input, 404 for a missing resource). Successful creates return 201.
- Write tests with `node:test` + `node:assert` and `supertest` against the exported `app`. Never start a real server in a test.
- Unused params named `req`, `res`, `next` or `_` are allowed by the lint config; keep the standard Express handler signature.

## Architecture

- `server.js` builds the Express app, mounts one router per resource (`/users`, `/health`), and exports `app`. It only calls `app.listen` when run directly (`require.main === module`), which is what lets tests import it.
- `routes/<resource>.js` holds one `express.Router()` per resource. A new resource means a new file here plus an `app.use(...)` line in `server.js`.
- `db/store.js` is an in-memory stand-in for a database. Data resets on every restart, and state is shared across tests in the same process (e.g. a `POST` in one test changes what later `GET`s see).
- There is no dotenv: `.env` is not loaded automatically. `.env.example` documents the variables. Only `PORT` is used.
