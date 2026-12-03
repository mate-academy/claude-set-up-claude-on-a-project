# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express (CommonJS, Node 22) REST API for users, used as the starter project for a Claude Code course.

## Commands

- `npm run dev`: start the API with `node --watch` on `http://localhost:3000` (the port comes from `PORT`)
- `npm test`: run all tests with Node's built-in runner (`node --test`, which finds `**/*.test.js`)
- `node --test tests/users.test.js`: run one test file
- `node --test --test-name-pattern="404"`: run only the tests whose names match
- `npm run lint`: run ESLint 8 (`eslint:recommended`, configured in `.eslintrc.json`)

CI (`.github/workflows/ci.yml`) runs `npm install`, then `npm run lint`, then `npm test` on Node 22. Both lint and tests must pass.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules. ESLint parses files as `sourceType: "script"`.
- Use one router file per resource in `routes/`, mounted in `server.js` with `app.use("/<resource>", ...)`. Don't define routes in `server.js`.
- Route handlers read and write data only through functions exported by `db/store.js`. They never touch the data arrays directly.
- Errors are JSON shaped as `{ error: "<message>" }`: send 400 for invalid input, 404 for a missing resource, and 201 for a created resource.
- Write tests with `node:test` and `node:assert`, and use `supertest` against the exported `app`. Don't use Jest or Mocha.
- This repo is course scaffolding. Don't change app code unless the task asks for it.

## Architecture

- `server.js` builds the Express app and only calls `listen()` when it is run directly (`require.main === module`). It exports `app`, so tests import it without opening a port.
- `db/store.js` is an in-memory store that resets on every restart. Its state is module-level, so it is shared by all tests in one process: tests that create users change what later tests see.
- Route `:id` params are strings. Convert them with `Number()` before you look up a record, because store IDs are numbers.
- Configuration comes from environment variables (see `.env.example`). `.env` holds secrets: don't read it or commit it.
