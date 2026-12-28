# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express REST API for users, backed by an in-memory store. It is the starter codebase for a Claude Code course.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with auto-restart
- `npm test` — run all tests
- `node --test tests/users.test.js` — run one test file
- `node --test --test-name-pattern="returns 404" tests/users.test.js` — run tests matching a name
- `npm run lint` — run ESLint

CI runs lint and tests on every push and pull request.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules; ESLint parses files as scripts.
- Access data through functions exported from `db/store.js`; never hold or change data in route files.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- Return errors as `{ error: "message" }` with the matching HTTP status code.

## Architecture

- `server.js` mounts the routers and exports `app`. It calls `listen` only when run directly, so tests import `app` without opening a port; keep that guard.
- `routes/` has one router file per resource. A new resource needs its own file there, mounted in `server.js`.
- `db/store.js` keeps data in module-level variables: it resets on restart and is shared by all tests in a file, so don't assert exact user counts or IDs after creating users.
- Nothing loads `.env`. To change the port, set it in the shell: `PORT=4000 npm run dev`.
