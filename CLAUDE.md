# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express API for users and health checks, backed by an in-memory store.

## Commands

- `npm run dev`: start the API on http://localhost:3000 with auto-reload
- `npm test`: run all tests
- `node --test --test-name-pattern="GET /health"`: run tests matching a name
- `npm run lint`: run ESLint (CI fails on lint errors)

## Conventions

- Write tests with the built-in `node:test` and `node:assert` plus `supertest`, not Jest or Mocha.
- Read and write data through functions exported by `db/store.js`, not directly in route files.
- Return errors as `{ error: "message" }` with the matching status code, not as plain text.

## Architecture

- `server.js` mounts one router per resource from `routes/`. It only listens when run directly, so tests can import `app` without opening a port.
- `db/store.js` data resets on restart and is shared by all tests in a file, so don't assert exact user counts or IDs.
- `.env` is not loaded automatically. Set variables in the shell, e.g. `PORT=4000 npm run dev`.
