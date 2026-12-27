# Users API

A small Express 4 JSON API for users, with a health check, backed by an in-memory store.

## Commands

- `npm run dev`: start the API on http://localhost:3000 and restart on changes
- `npm test`: run all tests; for one file, `node --test tests/users.test.js`
- `npm run lint`: run ESLint; CI runs lint, then tests, on every push and pull request

## Conventions

- Use CommonJS (`require` / `module.exports`), not `import` / `export`: ESLint parses every file as a script and fails on ES modules.
- Read and change data through functions in `db/store.js`, not by keeping state in a route file. Need a new operation? Add a function there and export it.
- Return errors as `{ "error": "message" }` with a matching status: `400` for invalid input, `404` for a missing record.
- Test with `supertest` against the `app` exported by `server.js`, not a running server. Tests in one file share the store, so don't assert exact user counts or the next id.
- Stage files by name, not with `git add .`: `.env` and `.claude/settings.local.json` are not really ignored, because their lines in `.gitignore` start with spaces.

## Architecture

- `server.js` is the entry point: it builds the app, mounts the routers, and listens only when run directly, so tests can import it.
- `routes/` has one router file per resource. A new resource needs its own file plus an `app.use(...)` line in `server.js`.
- `db/store.js` stands in for a database. Its data resets on every restart.
- `PORT` comes from the shell environment. Nothing loads `.env`.
