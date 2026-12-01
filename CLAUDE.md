# CLAUDE.md

Small Express REST API (users + health check) backed by an in-memory store.

## Commands

- `npm run dev` — start the API with auto-reload on http://localhost:3000
- `npm test` — run the test suite (Node's built-in runner)
- `npm run lint` — ESLint; CI runs lint then tests, so both must pass

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules — ESLint is set to `sourceType: "script"` and rejects `import`/`export`.
- Write routes as an `express.Router()` in `routes/<resource>.js`, mounted in `server.js` with `app.use("/<resource>", ...)`; return errors as `res.status(code).json({ error: "..." })`, not plain text or thrown errors.
- Access data only through functions exported from `db/store.js`, never by holding or mutating data inside a route; add a new store function when a route needs a new operation.
- Write tests in `tests/*.test.js` with `node:test` + `node:assert` + `supertest(app)`, not Jest/Mocha, and never call `app.listen` in tests.

## Architecture

- `server.js` — entry point: builds the Express app, mounts routers, exports `app`; only listens when run directly.
- `routes/` — one router file per resource (`users.js`, `health.js`).
- `db/store.js` — the only data layer; in-memory, resets on restart.
