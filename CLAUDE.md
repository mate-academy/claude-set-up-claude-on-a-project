# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express REST API for users, backed by an in-memory store.

## Commands

- `npm run dev` — start the API with auto-reload on http://localhost:3000
- `npm test` — run all tests
- `node --test --test-name-pattern="404" tests/users.test.js` — run a single test by name
- `npm run lint` — run ESLint

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules.
- Use `node:test` and `node:assert` with `supertest`, not Jest or Mocha.
- Return errors as `res.status(code).json({ error: "message" })`, not plain text.

## Architecture

- `server.js` is the entry point: it mounts the routers and exports `app`. Keep the `require.main` guard so tests can import `app` without opening a port.
- `routes/` has one file per resource; mount each new one in `server.js`.
- Routes access data only through the functions exported by `db/store.js`. Tests in the same file share its state.
- `.env` is not loaded automatically; set `PORT` in the shell.
