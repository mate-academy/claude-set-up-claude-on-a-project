# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express REST API (users and health check) backed by an in-memory store; the starter project for a Claude Code course.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with auto-restart (`PORT` overrides the port)
- `npm test` — run all tests
- `npm run lint` — ESLint; CI runs lint, then tests, on every push and PR

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules.
- Write tests with the built-in `node:test` and `node:assert` plus `supertest`, not Jest or Mocha.
- Return errors as JSON in the form `{ error: "message" }` with the matching status code, not as plain text.
- Access data through functions exported from `db/store.js`, not by holding state in route files.

## Architecture
- `server.js` builds the app, mounts each router, and exports `app`. It only listens when run directly, so tests can import `app` without opening a port; keep that guard.
- `routes/` has one router file per resource. A new resource needs its own file plus an `app.use(...)` line in `server.js`.
- `db/store.js` stands in for a database. Data resets on restart, and tests in the same file share its state.
- `.env` is not loaded automatically (there is no dotenv); set variables in the shell.
