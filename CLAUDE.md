# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express REST API for users, backed by an in-memory store.

## Commands

- `npm run dev`: start the API on port 3000 (or `PORT`), restarting on file changes
- `npm test`: run all tests
- `node --test --test-name-pattern="404" tests/users.test.js`: run a single test by name
- `npm run lint`: run ESLint

CI uses Node 22. `.env` is not loaded automatically (there is no `dotenv`), so set `PORT` in the shell.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules. ESLint parses files as scripts, so `import` fails lint.
- Use the built-in `node:test` and `node:assert` with `supertest`, not Jest or Mocha.
- Return errors as `{ error: "message" }` with a matching status code, not plain text.
- Access data through `db/store.js` functions, not directly in routes.

## Architecture

- `server.js` mounts each router and exports `app`. It only opens a port when run directly, so tests can import `app`; keep that guard.
- `routes/` has one file per resource. A new resource needs its own router file and an `app.use` line in `server.js`.
- `db/store.js` holds the data in memory. It resets on restart and is shared by all tests in a file, so tests should not depend on exact user counts.
