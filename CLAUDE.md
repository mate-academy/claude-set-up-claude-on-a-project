# claude-course-starter

Small Express REST API for managing users, backed by an in-memory store.

## Commands

- `npm run dev` - start the API with auto-reload on http://localhost:3000
- `npm test` - run all tests
- `node --test tests/users.test.js` - run a single test file
- `npm run lint` - run ESLint; CI runs lint and tests on every push

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import` / `export`).
- Read and write data through functions exported from `db/store.js`, not directly in route handlers.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- In tests, pass the `app` exported by `server.js` to `supertest`; do not call `app.listen()`.
- Return errors as `{ "error": "<message>" }` with a matching 4xx status, not as plain text.

## Architecture

- `server.js` - entry point: mounts the routers and exports `app`.
- `routes/` - one router file per resource; mount each new router in `server.js`.
- `db/store.js` - the only data access layer. Data resets on every restart.
- `tests/` - API tests that send requests to `app`.
