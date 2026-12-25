# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Express API (Node.js, CommonJS) with an in-memory data store that resets on restart.

## Commands

- `npm install` — install dependencies (Node 22 in CI)
- `npm run dev` — start the API with `node --watch` on http://localhost:3000
- `npm start` — start the API without watch mode
- `npm test` — run all tests with `node --test`
- `npm run lint` — run ESLint on the whole project
- Single test: `node --test --test-name-pattern="GET /health"` (matches test names by substring)

CI (`.github/workflows/ci.yml`) runs `npm install`, `npm run lint`, then `npm test`. Run lint and tests before committing.

## Architecture

- `server.js` builds the Express `app`, mounts the routers, and exports `app`. It calls `listen` only when run directly (`require.main === module`), so tests import `app` without opening a port. Keep that guard.
- `routes/` holds one Express router per resource: `users.js` (`/users`) and `health.js` (`/health`). Mount new routers in `server.js`.
- `db/store.js` is the only data access layer. Routes call `store.getAllUsers`, `store.getUserById`, and `store.createUser`. Seed data and the `nextId` counter live there.
- `tests/` uses `node:test` with `assert` and `supertest`. Tests import `app` from `server.js` and call it directly.

## Conventions

- Use `return res.status(404).json({ error: "User not found" })` for errors, not `res.send()` with plain text. Use status 400 for bad input and 404 for missing records.
- Use `store.getUserById(id)` (or `getAllUsers` / `createUser`) from routes, not direct access to the `users` array in `db/store.js`, which is not exported.
- Use `_` for an unused callback argument you must keep, not a named variable that is never read, so `npm run lint` stays clean.
- Config comes from environment variables (`PORT`, default 3000). Real secrets go in `.env`, which is git-ignored. Never commit `.env`; `.env.example` is the template.
