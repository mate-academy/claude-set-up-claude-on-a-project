# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express 4 API (users and health endpoints) used as the starter project for the Claude Code course. The course work is setting up Claude Code (`CLAUDE.md`, `.claude/settings.json`, `NOTES.md`); do not change the app code unless asked.

## Commands

```bash
npm install
npm run dev      # start with auto-reload on http://localhost:3000
npm test         # all tests (Node's built-in runner)
npm run lint     # ESLint

node --test tests/users.test.js                          # one test file
node --test --test-name-pattern="GET /health"            # tests matching a name
```

CI runs lint and tests on Node 22.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules; ESLint parses files as scripts.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- Return errors as `{ "error": "message" }` with the matching status code.
- Read and write data through the functions in `db/store.js`, never directly from a route.

## Architecture

- `server.js` builds the app and mounts each router. It only listens when run directly and exports `app`, so tests import it without opening a port.
- `routes/` has one router file per resource. A new resource also needs an `app.use(...)` line in `server.js`.
- `db/store.js` is an in-memory store with numeric IDs, so convert `req.params.id` with `Number()` before a lookup. Data resets on restart, and tests in the same file share it.
- `.env` is not loaded automatically (there is no `dotenv`). Set variables in the shell, e.g. `PORT=4000 npm run dev`.
