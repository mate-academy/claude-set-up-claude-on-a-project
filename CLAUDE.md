# CLAUDE.md

Express 4 REST API for users, backed by an in-memory store.

## Commands

- `npm run dev` — start the API on port 3000 with automatic restart.
- `npm test` — run all tests.
- `npm run lint` — run ESLint.
- `node --test --test-name-pattern="404" tests/users.test.js` — run tests matching the 404 pattern.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules.
- Use `node:test`, `node:assert`, and `supertest`, not Jest or Mocha.
- Access data through `db/store.js`; never store data in route files.
- Return errors as `{ error: "message" }` with the appropriate HTTP status code.

## Architecture

- `server.js` mounts routers and exports `app`. Preserve the conditional `listen()` so tests can import the app without starting a server.
- `routes/` contains one router per resource, mounted in `server.js`.
- `db/store.js` provides synchronous in-memory data access. Data resets on restart and is shared between tests in a file.
- `.env` is not loaded automatically. Set `PORT` in the shell to change the port.