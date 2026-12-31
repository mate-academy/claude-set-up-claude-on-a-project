# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the API with auto-reload on http://localhost:3000 (override with the `PORT` environment variable)
- `npm run lint` — ESLint; CI runs lint, then tests, on Node 22

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES module `import` / `export`; ESLint parses files as scripts.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- Return errors as `{ error: "message" }` with the matching status code, not plain text.
- Access data through functions exported from `db/store.js`; don't hold or change data in route files.

## Architecture

- `server.js` builds the app and mounts one router per resource from `routes/`. A new resource needs its own route file and an `app.use` line here.
- `server.js` exports `app` and only listens when run directly, so tests can import it without opening a port. Keep that guard.
- `db/store.js` holds data in module-level variables: it resets on restart, and tests in the same file share its state.
- Nothing loads `.env` automatically (there is no `dotenv`); set variables in the shell.
- Routes access and update data through functions exported by `db/store.js`; keep data access out of the route files.