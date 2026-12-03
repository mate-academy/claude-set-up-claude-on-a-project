# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express API that serves user and health endpoints from an in-memory store.

## Commands

- `npm run dev` — start the API with auto-reload on http://localhost:3000
- `npm test` — run the tests
- `npm run lint` — run ESLint

## Conventions

- Use `require` / `module.exports`, not `import` / `export`; ESLint is set to `sourceType: "script"` and ESM fails lint.
- Use `node:test` with `node:assert` and `supertest` for tests, not Jest or Mocha.
- Return errors as `res.status(<code>).json({ error: "<message>" })`, not plain text or thrown exceptions.
- Keep the `require.main === module` guard around `app.listen` in `server.js`, so tests can import `app` without opening a port.

## Architecture

- `server.js` is the entry point: it creates the app, mounts each router, and exports `app`.
- `routes/` has one route file per resource (`users.js`, `health.js`), mounted by path prefix in `server.js`.
- All data access goes through `db/store.js`; routes never touch the data directly.
