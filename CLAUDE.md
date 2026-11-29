# CLAUDE.md
Starter Express 4 API (CommonJS, Node 22 in CI)

## Commands

```
npm install
npm run dev                                  # node --watch server.js, API on http://localhost:3000
npm start                                    # run without watch
npm test                                     # node --test (runs tests/*.test.js)
npm run lint                                 # eslint . (CI runs lint, then test)
node --test tests/users.test.js              # single file
node --test --test-name-pattern="GET /health" # single test by name
```

## Architecture

- `server.js` builds the Express `app`, mounts routers (`/users`, `/health`), and exports `app`. It calls `listen` only when run directly (`require.main === module`), so tests import `app` without opening a port. Keep that guard when editing.
- `routes/` holds one Express router per resource, mounted in `server.js`. Routes do validation and status codes; they call `db/store.js` for data.
- `db/store.js` is the only data layer: a module-level array with `getAllUsers`, `getUserById`, `createUser`. It is not persisted and resets on restart. Tests share this state within one process, so write tests that don't depend on exact user counts or on users created in other tests.
- `tests/` uses `node:test` + `node:assert` with `supertest` against the exported `app`.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ESM (`import` / `export`). ESLint is configured as a script with Node + ES2022 globals.
- Use the `db/store.js` functions for data access, not arrays or other data state declared in route files.
- Unused params must be named `_`, `req`, `res`, or `next` to avoid the `no-unused-vars` warning.
- Error responses are JSON: `{ error: "<message>" }` with a 4xx status.
- Ids are numbers. Route handlers convert `req.params` with `Number(...)` before calling the store.
- Config comes from `process.env` (e.g. `PORT`). Never commit `.env`; `.env.example` documents the variables.
