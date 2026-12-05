# CLAUDE.md

A small Express REST API (Node.js) that serves `/users` and `/health` from an in-memory store.

## Commands

- `npm run dev` — start the API on http://localhost:3000 (restarts on file changes)
- `npm test` — run all tests (Node's built-in test runner)
- `npm run lint` — ESLint; must pass with no errors before committing (CI runs lint + test)

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import` / `export`). ESLint is set to `sourceType: "script"`.
- Write tests with `node:test` + `node:assert` + `supertest`, not Jest or Mocha. Put them in `tests/<resource>.test.js`.
- Routes never touch data directly: read and write only through the functions exported by `db/store.js`.
- Send errors as JSON `{ "error": "<message>" }` with the matching status code (400 bad input, 404 not found). Send 201 for a created resource.
- Don't add npm packages without asking first.

## Architecture

- `server.js` builds the Express app, mounts the routers, and exports `app`. It only calls `listen()` when run directly, so tests can import `app` without opening a port. Keep it that way.
- `routes/` has one file per resource (`users.js`, `health.js`). Each exports an `express.Router()` and is mounted in `server.js` (`app.use("/users", ...)`).
- `db/store.js` is the data layer: an in-memory array that resets on every restart. It stands in for a real database.
- Config comes from environment variables (`PORT`). `.env.example` shows the shape; the real `.env` is git-ignored and must never be read or committed.
