# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express (CommonJS, Node 22) REST API that serves users from an in-memory store. It's the starter project for a Claude Code course.

## Commands

```bash
npm install
npm run dev                                   # node --watch server.js, on http://localhost:3000 (PORT overrides it)
npm test                                      # node --test, which finds tests/*.test.js
node --test tests/users.test.js               # run a single test file
node --test --test-name-pattern="404"         # run tests whose name matches a pattern (pass files, not a directory)
npm run lint                                  # eslint . (eslint 8, legacy .eslintrc.json)
```

CI (`.github/workflows/ci.yml`) runs `npm run lint` and then `npm test` on Node 22 for every push and PR.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules. ESLint is set to `sourceType: "script"`.
- Put each resource in its own file in `routes/` that exports an `express.Router()`, and mount it in `server.js` (`app.use("/users", ...)`).
- Route handlers get data through the functions in `db/store.js`. They never touch the arrays directly. To store a new kind of data, add a function to the store.
- Send errors as JSON in the form `{ error: "<message>" }`, with the matching status: 400 for bad input, 404 when something is missing, 201 for a create.
- Write tests with `node:test` and `node:assert` plus `supertest`. Import `app` from `../server`. Don't add Jest or Mocha, and don't start a real server.
- Path params arrive as strings. Convert them with `Number()` before passing them to the store, because the store compares ids with `===`.

## Architecture

- `server.js` builds the app, applies `express.json()`, and mounts the routers. It calls `app.listen` only when `require.main === module`, so tests can import `app` without opening a port.
- `routes/*.js` holds the HTTP layer: one router per resource (`users`, `health`).
- `db/store.js` stands in for a database. Its state lives at module level and resets when the process restarts. Tests in the same file share that state (`node --test` gives each file its own process), so a test that POSTs adds to the data the later tests in that file see.
- Config comes from environment variables. `.env.example` lists them; at the moment only `PORT` is used.
