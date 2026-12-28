# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express 4 REST API for users, backed by an in-memory store. It is the starter project for the Claude Code course.

## Commands

- `npm run dev`: start the API on http://localhost:3000 with reload on change (`PORT` overrides the port)
- `npm test`: run all tests
- `node --test tests/users.test.js`: run one test file
- `node --test --test-name-pattern="404" tests/users.test.js`: run tests whose name matches
- `npm run lint`: run ESLint

CI runs lint and tests on Node 22 for every push and pull request.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules. ESLint parses files as scripts, so `import` fails lint.
- Use `node:test` and `node:assert` with `supertest`, not Jest or Mocha.
- Return errors as `{ error: "message" }` with the matching status code, not plain text.
- Access data through functions exported from `db/store.js`; never keep data in route files.

## Architecture

- `server.js` builds the app, mounts each router at its base path, and exports `app`. It only listens when run directly, so tests can import `app` without opening a port. Keep that guard.
- `routes/` has one router file per resource. A new resource needs its own file there plus an `app.use` line in `server.js`.
- `db/store.js` holds all data in module-level variables. It resets on restart, and tests in the same file share its state.
