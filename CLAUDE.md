# CLAUDE.md

Starter Express API (Node.js, CommonJS) with in-memory data. No build step.

## Commands

- `npm install` — install dependencies
- `npm run dev` — start the API with `node --watch` on http://localhost:3000
- `npm start` — start the API without watch mode
- `npm test` — run all tests (`node --test`, Node's built-in runner, with supertest)
- `npm run lint` — run ESLint over the whole repo

## Architecture

- **Entry point:** `server.js` builds the Express `app`, mounts the routers (`/users`, `/health`), and calls `app.listen` only when run directly (`require.main === module`). It exports `app` so tests can call it through supertest without opening a port. Keep this guard when editing `server.js`.
- **Routes:** one file per resource in `routes/`, each exporting an `express.Router()`. Register new routers in `server.js`.
- **Data:** `db/store.js` holds the users array in module-level state and exposes `getAllUsers`, `getUserById`, `createUser`. Routes must go through this module, not touch the array directly. Data is not persisted and resets on restart; IDs are auto-incremented numbers, and `GET /users/:id` converts the param with `Number()`.
- **Tests:** `tests/*.test.js` import `app` from `server.js` and assert against HTTP responses. Tests share the same in-memory store, so don't assume a fixed user count beyond the seeded data.
- **Config:** `PORT` is read from `process.env` (default 3000). Nothing loads `.env` automatically (no dotenv dependency), so `.env.example` is documentation only.

## Conventions

- Lint is `eslint:recommended` with `no-unused-vars` as a warning; unused arguments named `_`, `req`, `res`, or `next` are allowed.
- Error responses use the shape `{ error: "<message>" }` with an appropriate status code (400 for validation, 404 for missing resources).
- New endpoints get a matching test in `tests/`.
