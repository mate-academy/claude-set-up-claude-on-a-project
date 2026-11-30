# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Small Express API (users and health endpoints) used as the starter project for a Claude Code course.

## Commands

- `npm install`: install dependencies
- `npm run dev`: start the API with file watching on http://localhost:3000 (override with `PORT`)
- `npm test`: run all tests (Node's built-in runner)
- `node --test tests/users.test.js`: run one test file
- `node --test --test-name-pattern="returns 404" tests/users.test.js`: run tests matching a name
- `npm run lint`: run ESLint

CI runs lint and tests on Node 22.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules; ESLint parses files as scripts.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- Call functions exported by `db/store.js` for data; don't keep state in route files.
- Return errors as `{ "error": "<message>" }` with a matching status code.

## Architecture

- `server.js` builds the app, mounts the routers, and exports `app`. It calls `listen` only when run directly, so tests import `app` without opening a port. Keep that guard.
- `routes/` has one router per resource, and routes access data through `db/store.js`. To add a resource, create its route file and mount it in `server.js`.
- `db/store.js` is an in-memory store. Data resets on restart, and tests in the same process share its state.
- `.env` is git-ignored and `.env.example` is only a sample. Nothing loads `.env` automatically, so set variables in the shell.
