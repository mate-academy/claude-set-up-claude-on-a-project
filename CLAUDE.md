# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express API (users and health endpoints, in-memory data) used as the starter project for the Claude Code course. See `README.md` for the current assignment; it asks for Claude Code configuration only, not app code changes.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with auto-reload
- `npm test` — run all tests (Node's built-in runner)
- `node --test tests/users.test.js` — run one test file
- `node --test --test-name-pattern="404" tests/users.test.js` — run tests matching a name
- `npm run lint` — ESLint; CI runs lint and tests on Node 22

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules; ESLint parses files as scripts.
- Always use named exports, never default exports: `module.exports = { router }`, not `module.exports = router`. `server.js` and the existing `routes/` files predate this rule; don't copy their export style.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- Return errors as JSON with a status code: `res.status(404).json({ error: "User not found" })`.

## Architecture

- `server.js` builds the app, mounts the routers and exports `app`. It only listens when run directly, so tests can import it without opening a port. Keep that guard.
- `routes/` has one router file per resource. A new one must also be mounted in `server.js`.
- Routes read and write data only through the functions exported by `db/store.js`. IDs there are numbers, so convert `req.params.id` with `Number()` before a lookup.
- The store is module-level state: it resets on restart, and tests in the same file share it.
- `.env` is not loaded automatically (there is no `dotenv`). Set `PORT` in the shell to change the port.
