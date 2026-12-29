# claude-course-starter

A small Express REST API (users and health check) backed by an in-memory store.

## Commands

- `npm run dev` - start the API on http://localhost:3000 and restart on changes
- `npm test` - run the tests (Node's built-in test runner with supertest)
- `npm run lint` - check the code with ESLint

Run `npm test` and `npm run lint` before every commit.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import` / `export`).
- Read and write data through functions in `db/store.js`, not directly inside route files.
- Return errors as `res.status(code).json({ error: "message" })`, not as plain text.
- Use `node:test` and `node:assert` for tests, not Jest or Mocha.

## Architecture

- `server.js` - entry point; mounts the routes and exports `app` so tests can import it without opening a port
- `routes/` - one file per resource (`users.js`, `health.js`)
- `db/store.js` - the only place that holds data; it resets when the server restarts
- `tests/` - API tests that call `app` through supertest
