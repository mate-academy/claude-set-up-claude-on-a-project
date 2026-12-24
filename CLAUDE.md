# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Small Express 4 REST API (users and health endpoints) backed by an in-memory store. It is the starter repo for a Claude Code course; the README's current project is about Claude configuration only and says not to change the app code.

## Commands

- `npm install`: install dependencies
- `npm run dev`: start the API with file watching on http://localhost:3000
- `npm test`: run all tests (Node's built-in runner)
- `node --test tests/users.test.js`: run one test file
- `node --test --test-name-pattern="GET /health" tests/users.test.js`: run tests matching a name
- `npm run lint`: run ESLint

CI runs lint and tests on Node 22 for every push and pull request.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules; ESLint parses files as scripts.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- Return errors as `{ error: "message" }` with the matching HTTP status.

## Architecture

- `server.js` builds the app, mounts each router at its base path, and exports `app`. It only listens when run directly, so tests can import it without opening a port; keep that guard.
- `routes/` has one router file per resource. A new resource needs its own file there and an `app.use` line in `server.js`.
- `db/store.js` owns all data. Routes call its functions rather than holding data themselves. IDs are numbers, so convert `req.params.id` before lookup.
- Store state is module-level: it resets on restart and is shared by all tests in the same file.
- Nothing loads `.env` automatically (there is no `dotenv`); set `PORT` in the shell environment.
