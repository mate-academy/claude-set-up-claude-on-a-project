# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express 4 REST API for users, backed by an in-memory store. It is the starter project for a Claude Code course; the current exercise (see `README.md`) adds Claude configuration only, so don't change the app code unless asked.

## Commands

- `npm install` – install dependencies
- `npm run dev` – start the API with auto-reload on http://localhost:3000
- `npm test` – run all tests
- `node --test tests/users.test.js` – run one test file
- `node --test --test-name-pattern="returns 404" tests/users.test.js` – run a single test by name
- `npm run lint` – ESLint; CI runs lint and then tests on Node 22

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules; ESLint parses files as scripts.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- Return errors as `{ error: "message" }` with the matching status code.
- Access data through functions exported from `db/store.js`, never directly from a route.

## Architecture

- `server.js` builds the app, mounts each router at its path, and exports `app`. It only listens when run directly, so tests can import it without opening a port. Keep that guard.
- `routes/` has one router file per resource. A new resource needs its own file plus an `app.use` line in `server.js`.
- `db/store.js` holds data in module-level variables: it resets on restart, and is shared by all tests in a file, so don't assume exact user counts or ids after a create.
- Nothing loads `.env` automatically. Set `PORT` in the shell (`PORT=4000 npm run dev`).
