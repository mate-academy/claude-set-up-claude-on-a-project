# CLAUDE.md

A small Express.js REST API (users + health check) backed by an in-memory store, used as the base project for a Claude Code course.

## Commands

- `npm run dev` — start the API with `node --watch` on http://localhost:3000 (override with `PORT`)
- `npm test` — run all tests (Node's built-in `node --test` runner)
- `node --test --test-name-pattern="404"` — run only tests whose name matches
- `npm run lint` — ESLint over the whole repo

CI runs lint + tests on Node 22; both must pass.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules — ESLint is configured with `sourceType: "script"`.
- One router file per resource in `routes/`, mounted in `server.js` with `app.use("/<resource>", ...)`. Don't define routes in `server.js`.
- Routes access data only through functions exported from `db/store.js`; never touch the `users` array or add data logic in a route.
- Error responses use `res.status(<code>).json({ error: "<message>" })`, and the route `return`s right after.
- Tests use `node:test` + `node:assert` + `supertest` against the exported `app`. Don't add Jest/Mocha, and don't call `app.listen` in tests.

## Architecture

- `server.js` builds the Express app, mounts the routers, and exports `app`. It only calls `listen` when run directly (`require.main === module`), so tests can import it without opening a port.
- `routes/` holds one router file per resource (`users.js`, `health.js`); each is mounted in `server.js`.
- `db/store.js` is a module-level in-memory store standing in for a database: data resets on restart, and IDs come from an incrementing `nextId`. Because it is a singleton, state changes (e.g. `POST /users`) persist across tests in the same run — tests shouldn't assume a fixed user count.
- Config comes from environment variables (see `.env.example`); real values go in `.env`, which must never be read or committed.
