# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express REST API (users and health endpoints) backed by an in-memory store.

## Commands

- `npm run dev`: start the API on http://localhost:3000 with auto-restart
- `npm test`: run all tests
- `node --test tests/users.test.js`: run one test file
- `npm run lint`: run ESLint

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules.
- Use `node:test`, `node:assert` and `supertest` for tests, not Jest or Mocha.
- Use the functions exported from `db/store.js` to read and write data, not variables in route files.
- Use `{ "error": "message" }` with a 4xx status for client errors, not plain text or a 200 response.

## Architecture

- `server.js` is the entry point: it mounts the routers and exports `app`. It only listens when run directly, so tests can import `app`; keep that guard.
- `routes/` has one file per resource. Mount each new one in `server.js`.
- `db/store.js` holds all data in memory; it resets on every restart.
- `.env` is not loaded automatically; set variables such as `PORT` in the shell.
