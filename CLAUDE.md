# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Small Express REST API (users + health) used as the base project for the Claude Code course; later course levels build on it.

## Commands

- `npm run dev`: start the API with `node --watch` on `PORT` (default 3000)
- `npm test`: Node's built-in test runner (`node:test`), not Jest or Mocha
- `node --test --test-name-pattern="404"`: run a single test by name
- `npm run lint`: ESLint 8 with a legacy `.eslintrc.json` config, not flat config

CI (`.github/workflows/ci.yml`) runs lint, then tests, on Node 22. Run both before you commit.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules: ESLint parses files as `sourceType: "script"`.
- Return errors as JSON `{ error: "message" }` with the right status (400 for validation, 404 for not found).
- Routes never touch data directly: go through the functions exported by `db/store.js`.
- Unused handler args must be named `req`, `res`, `next` or `_` to pass lint.
- Write tests with `node:assert` + `supertest` against the exported `app`. Don't call `listen()`.

## Architecture

- `server.js` builds the app, mounts routers, and only calls `listen()` when run directly (`require.main === module`), so tests can import it.
- `routes/`: one Express router per resource (`users.js` → `/users`, `health.js` → `/health`).
- `db/store.js`: in-memory store with module-level state. It resets on restart and is shared across all tests in a run, so tests that create users change what other tests see.

## Workflow

- Ask before you edit app code (`server.js`, `routes/`, `db/`). The current course project is about Claude Code setup, not about changing the app.
- One branch per course level (e.g. `set-up-claude`). Open PRs against the upstream course repo, not the fork.
- Never commit `.env` or `.claude/settings.local.json`. `.claude/settings.json` is shared and committed.
