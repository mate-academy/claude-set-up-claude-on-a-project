# CLAUDE.md

Express (Node.js) REST API for managing users with a health check endpoint.

## Commands

- `npm run dev` — start the API on `http://localhost:3000` with `node --watch` (override with `PORT`)
- `npm test` — run all tests (`node --test`)
- `node --test --test-name-pattern="404" tests/users.test.js` — run a single test by name
- `npm run lint` — run ESLint (both `npm run lint` and `npm test` must pass)

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import`).
- Use double quotes and semicolons, not single quotes or omitted semicolons.
- Access data in routes only through functions exported from `db/store.js`, not by touching arrays directly; add a new store function when needed.
- Return errors as JSON `{ error: "<message>" }` (`400` for invalid input, `404` for not found) and `201` with the created object on `POST`.
- Put a one-line comment above each route: `// GET /users/:id — what it does`.
- Write tests with `node:test`, `node:assert`, and `supertest` against the exported `app` — do not call `app.listen`.

## Architecture

- `server.js` — entry point that builds `app`, mounts resource routers (`/users`, `/health`), and exports `app` (calls `listen` only when `require.main === module`).
- `routes/` — one `express.Router()` file per resource, mounted in `server.js`.
- `db/store.js` — in-memory store with shared module state (resets on restart; tests in the same process see each other's writes).
