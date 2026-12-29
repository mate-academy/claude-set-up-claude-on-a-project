# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Small Express REST API (users and health endpoints) backed by an in-memory store; the starter project for a Claude Code course.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with auto-restart
- `npm test` — run all tests (Node's built-in runner)
- `node --test --test-name-pattern="GET /health"` — run a single test by name
- `npm run lint` — ESLint; CI runs lint, then tests, on every push and PR

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules; ESLint parses files as scripts and rejects `import`/`export`.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha. Pass the exported `app` to `request()`; don't start a server.
- Return errors as `{ error: "message" }` with the matching status code, as in `routes/users.js`.
- Route handlers go through the functions exported by `db/store.js`; don't hold data in route files.

## Architecture

- `server.js` builds the app, mounts each router at its base path, and exports `app`. It only listens when run directly, so tests can import it without opening a port.
- `routes/` has one router per resource. A new resource needs its own file here plus an `app.use(...)` line in `server.js`.
- `db/store.js` stands in for a database. Its data resets on restart and is shared by all tests in a file, so don't assert exact user counts or IDs.
- Nothing loads `.env` automatically. Set variables in the shell, e.g. `PORT=4000 npm run dev`.

## Repo constraint

The course task in `README.md` covers Claude setup only (`CLAUDE.md`, `.claude/settings.json`, `NOTES.md`). Don't change the app code for it.
