# Users API

Small Express REST API for users and health checks, backed by an in-memory store (data resets on restart).

## Commands

- `npm run dev` - start with auto-reload on http://localhost:3000
- `npm test` - run all tests
- `node --test tests/users.test.js` - run one test file
- `npm run lint` - run ESLint

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES module `import` / `export`.
- Read and write data through functions in `db/store.js`; don't hold data in route files.
- Return errors as `{ error: "message" }` with a matching 4xx status, not plain text.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.

## Architecture

- `server.js` - entry point; mounts routes and exports `app`. It only listens when run directly, so tests can import `app` without opening a port.
- `routes/` - one router file per resource; mount new ones in `server.js`.
- `db/store.js` - the only data access layer.
