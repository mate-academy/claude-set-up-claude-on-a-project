# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A small Express API starter (`claude-course-starter`) used for Claude Code course exercises.

## Commands

- `npm run dev` — start the API with auto-reload (`node --watch server.js`) on `http://localhost:3000`
- `npm test` — run the test suite (`node --test`, using `supertest` against the exported `app`)
- `npm run lint` — run ESLint over the whole project
- `npm install` — install dependencies (run once after cloning)

There is no single-test command; `node --test` runs everything in `tests/`.

## Conventions

- CommonJS throughout (`require`/`module.exports`), not ES modules.
- One route file per resource in `routes/` (e.g. `users.js`, `health.js`), mounted in `server.js`.
- Routes never touch data directly — all reads/writes go through `db/store.js`.
- Error responses are `{ error: "<message>" }` with the matching status code (400 for bad input, 404 for not found).

## Architecture

- `server.js` is the entry point: builds the Express `app`, mounts each router under its resource path (`/users`, `/health`), and only calls `app.listen` when the file is run directly — not when `require`d — so tests can import `app` without opening a port.
- `routes/` holds one router per resource; each is a thin HTTP layer that validates input and delegates to `db/store.js`.
- `db/store.js` is an in-memory data store standing in for a real database. Data resets on every server restart.
- `tests/` uses `node:test` + `supertest` to exercise the app through HTTP without a running server.
