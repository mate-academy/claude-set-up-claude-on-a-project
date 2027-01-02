# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Call this specific project Module 3. Module 3 is a small Express 4 REST API (users and health endpoints) backed by an in-memory store. It is the starter repo for a Claude Code course (npm package name: `claude-course-starter`); the README is the course assignment, and that assignment says not to change the app code.

## Commands

- `npm run dev`: start the API with auto-reload on http://localhost:3000
- `npm test`: run all tests
- `node --test tests/users.test.js`: run one test file
- `node --test --test-name-pattern="returns 404" tests/users.test.js`: run a single test by name
- `npm run lint`: ESLint; CI runs lint, then tests, on Node 22

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules; ESLint parses files as scripts.
- Test with the built-in `node:test` and `node:assert` plus `supertest`, not Jest or Mocha.
- Return errors as `{ error: "message" }` with the matching status code.

## Architecture

- `server.js` builds the app and mounts one router per resource from `routes/`. It only listens when run directly and exports `app`, so tests pass it to `supertest` without opening a fixed port. Keep that guard.
- Routes access data only through the functions exported by `db/store.js`, never by holding their own state.
- Store data is module-level and resets on restart. Tests in the same file share it, so a user created in one test is visible to later ones.
- `.env` is not loaded automatically (there is no `dotenv`). Set `PORT` in the shell, or run `node --env-file=.env server.js`.
