# Claude course starter

A small Express REST API for users, backed by an in-memory store.

## Commands

- `npm run dev` - start the API on http://localhost:3000 with auto-reload
- `npm test` - run all tests
- `node --test tests/users.test.js` - run a single test file
- `npm run lint` - run ESLint; CI runs lint and tests on every push

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES module `import` / `export`.
- Read and write data through functions in `db/store.js`, not directly in route files.
- Return errors as `{ error: "message" }` with a matching status code, not plain text.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest. Import `app` from `server.js`; do not start a server.

## Architecture

- `server.js` - entry point; mounts the routers and exports `app`. It only listens when run directly.
- `routes/` - one file per resource. Mount each new router in `server.js`.
- `db/store.js` - the only data layer. Data resets on every restart.
- `.env` is not loaded automatically. Set variables in the shell, e.g. `PORT=4000 npm run dev`.
