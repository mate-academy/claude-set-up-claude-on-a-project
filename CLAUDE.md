# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Starter Express API (CommonJS, Node 22) used as the base for the Claude Code course projects. Users and health endpoints over an in-memory store.

## Commands

- `npm run dev` — start with `node --watch` on http://localhost:3000 (`PORT` env var overrides)
- `npm test` — run all tests (Node's built-in `node:test` runner, not Jest/Mocha)
- `node --test tests/users.test.js` — run a single test file; add `--test-name-pattern="<name>"` to run one test
- `npm run lint` — ESLint 8 (`eslint:recommended`); CI runs lint then tests

## Conventions

- CommonJS only (`require` / `module.exports`); ESLint `sourceType` is `script`, so don't use ES module `import`.
- Tests use `node:test` + `node:assert` with `supertest` against the exported `app`; don't introduce another test framework.
- Unused args must be named `_`, `req`, `res`, or `next` to avoid lint warnings.
- Errors are returned as JSON `{ error: "<message>" }` with an appropriate status code.
- Copy `.env.example` to `.env` for config; never read or commit `.env`.

## Architecture

- `server.js` builds the Express app, mounts routers (`/users`, `/health`), and exports `app`. It only calls `listen` when run directly (`require.main === module`), so tests import `app` without opening a port. Keep that guard.
- One router file per resource in `routes/`; routers handle validation and HTTP concerns only and access data exclusively through `db/store.js`.
- `db/store.js` is an in-memory stand-in for a database (module-level array plus `nextId` counter). Data resets on restart, and state is shared across tests in the same process.
