# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express (Node 22, CommonJS) JSON API for users, used as a starter project for the Claude Code course.

## Commands

- `npm run dev`: start the API with `node --watch` on http://localhost:3000 (`PORT` overrides the port)
- `npm test`: run all tests with the built-in `node:test` runner (no Jest or Mocha)
- `npm run lint`: ESLint (`eslint:recommended`, legacy `.eslintrc.json` config)

CI (`.github/workflows/ci.yml`) runs `npm run lint`, then `npm test`, on every push and PR. Both must pass.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules. ESLint is set to `sourceType: "script"`.
- Errors are JSON in the form `{ "error": "<message>" }` with the matching status (400 for validation, 404 for not found). Successful creates return 201.
- Route params are strings: convert them with `Number(req.params.id)` before you look anything up in the store.
- Unused `req`, `res`, `next` and `_` arguments are allowed by the lint config. Keep the standard Express handler signature.
- Nothing loads `.env` (there's no dotenv). Config comes from `process.env`, and `.env.example` documents the variables. Never read or commit `.env`.

## Architecture

- `server.js` builds the Express app, mounts one router per resource, and exports `app`. It calls `listen()` only when run directly (`require.main === module`), so tests can import the app without opening a port.
- `routes/<resource>.js` exports one `express.Router()`, mounted in `server.js` (`/users`, `/health`). A new resource means a new route file plus an `app.use(...)` line in `server.js`.
- `db/store.js` is the only data-access layer: an in-memory array that resets on every restart. Routes call its functions (`getAllUsers`, `getUserById`, `createUser`) and never touch the data directly.
- `tests/*.test.js` use `node:test` + `node:assert` + `supertest` against the exported `app`. The store is shared module state, so data created in one test stays visible to later tests in the same file.
