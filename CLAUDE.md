# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

An Express REST API with a `/users` resource backed by an in-memory data store, plus a `/health` liveness check (`GET /health` returns `{ "status": "ok" }`).

## Commands

- `npm run dev`: start the API with auto-reload on http://localhost:3000
- `npm test`: run all tests (`node --test` + supertest)
- `node --test --test-name-pattern="<name>" tests/users.test.js`: run a single test
- `npm run lint`: ESLint. CI runs lint and then the tests, and both must pass.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules.
- Send errors as `return res.status(code).json({ error: "message" })`, not plain text or thrown errors.
- Routes access data only through functions exported from `db/store.js`, never the `users` array directly. Add a store function when you need a new operation.
- Never read or commit `.env`. Add new config keys to `.env.example`.

## Architecture

- `server.js` is the entry point: it mounts the routers and exports `app`. It only calls `listen()` when run directly, so tests can import it. Keep that guard.
- `routes/` has one router file per resource, each mounted in `server.js`.
- `db/store.js` holds the in-memory data, which resets on restart. Tests share this state within a file.
