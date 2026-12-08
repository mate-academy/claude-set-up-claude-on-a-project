# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express REST API that serves `/users` (list, get, create) and `/health` from an in-memory store.

## Commands

- `npm run dev`: start the API on http://localhost:3000 with auto-restart.
- `npm test`: run all tests with Node's built-in runner (`node --test`).
- `node --test --test-name-pattern="404" tests/users.test.js`: run only the tests whose names match.
- `npm run lint`: run ESLint. CI runs lint and then the tests on Node 22, and both must pass.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules. ESLint is set to `sourceType: "script"`, so `import` fails lint.
- Use `node:test` + `node:assert` + `supertest`, not Jest or Mocha. Tests import `app` from `server.js`. Never call `app.listen()` in tests.
- Read and write data through `db/store.js` functions. Never change the `users` array from a route.
- Return errors as `res.status(<code>).json({ error: "<message>" })`, not as plain text or thrown exceptions.
- Use `.env.example` to document config. Never read or commit `.env`.

## Architecture

- `server.js` is the entry point. It mounts one router per resource and exports `app`. It only calls `listen()` when it is run directly, so tests can import it without opening a port.
- `routes/` has one file per resource (`users.js`, `health.js`), each an `express.Router`. Validation and status codes live in the routes.
- `db/store.js` is the only data layer. It is in-memory, resets on every restart, and its state is shared across tests in the same run.
- To add a resource: create `routes/<name>.js`, mount it in `server.js` and add its data functions to `db/store.js`.
