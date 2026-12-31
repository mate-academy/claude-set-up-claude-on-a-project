# CLAUDE.md 

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express REST API (users and health check) backed by an in-memory store; the starter project for a Claude Code course.

## Commands

- `npm run dev` — start on http://localhost:3000 with auto-reload (`PORT` overrides)
- `npm test` — run all tests (Node's built-in runner)
- `npm run lint` — ESLint; CI runs lint and tests on Node 22

## Conventions

- Use CommonJS (`require`/`module.exports`), not ES modules; ESLint parses files as scripts.
- Use `node:test`, `node:assert` and `supertest` for tests, not Jest or Mocha.

## Architecture

- `server.js` builds the app, mounts the routers, and exports `app`. It only listens when run directly, so tests can import it without opening a port; keep that guard.
- `routes/` has one router file per resource. A new resource needs its own file plus an `app.use("/<resource>", ...)` line in `server.js`.
- `db/store.js` holds the in-memory data, which resets on restart. Routes read and write data through its exported functions, not directly.
