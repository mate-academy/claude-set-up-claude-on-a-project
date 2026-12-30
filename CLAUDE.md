# CLAUDE.md

Small Express API (users and health endpoints) backed by an in-memory store.

## Commands

- `npm install` — required once before the commands below
- `npm run dev` — start the API on http://localhost:3000 with auto-reload
- `npm test` — run all tests
- `node --test --test-name-pattern="returns 404" tests/users.test.js` — run one test by name (drop the pattern to run the whole file)
- `npm run lint` — run ESLint

CI runs lint and tests on Node 22; run both before committing.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules; ESLint parses files as scripts.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- Return errors as `{ "error": "message" }` with the matching status code (400 for invalid input, 404 for a missing resource), not as plain text.

## Architecture

- `server.js` mounts the routers and exports `app`. Keep its `require.main === module` guard: it lets tests import `app` without opening a port.
- `routes/` has one router file per resource. Mount new ones in `server.js`.
- Routes access data only through the functions exported by `db/store.js`, never by holding data themselves.
- Store IDs are numbers compared with `===`, so convert `req.params.id` with `Number()` first.
- Store data resets on restart but is shared by all tests in a file, so don't assert exact user counts.
- `.env` is not loaded automatically (there is no dotenv); set `PORT` in the shell.
