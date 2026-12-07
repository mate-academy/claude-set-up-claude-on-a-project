# CLAUDE.md

Small Express API (CommonJS, Node 22) exposing `/users` and `/health`, backed by an in-memory store.

## Commands

- `npm run dev` — start the API with auto-reload on http://localhost:3000
- `npm test` — run all tests (built-in `node --test`, not Jest)
- `node --test tests/users.test.js` — run one test file (add `--test-name-pattern="<name>"` to filter)
- `npm run lint` — ESLint; CI runs lint, then tests

## Conventions

- Use `require` / `module.exports`, not ESM `import` (ESLint is set to `sourceType: "script"`).
- Return errors as `{ error: "<message>" }` with 400 for bad input and 404 for a missing resource.
- Convert route params with `Number(req.params.id)` before calling the store; they arrive as strings.
- A non-numeric id (`/users/abc`) becomes `NaN`, matches nothing, and returns 404, not 400. Keep it that way.
- Write tests with `node:test` + `node:assert` and `supertest`, importing `app` from `../server`, not starting a server.
- The store is shared by every test in a process and has no reset. After a `POST /users`, don't assert on exact user counts or ids.
- Put new config in `.env.example`; never read or edit `.env`.

## Architecture

- `server.js` creates the Express `app`, mounts the routers, and exports `app`. It calls `listen` only when run directly (`require.main === module`) so tests can import it without opening a port; keep that guard.
- `routes/` holds one router file per resource (`users.js`, `health.js`). A new resource gets a new file plus an `app.use` line in `server.js`.
- `db/store.js` is the only data layer: an in-memory store that resets on restart. Routes call its exported functions and never touch its data directly. `getAllUsers()` returns the live array, so never mutate its result. New data access means a new exported function in the store.
