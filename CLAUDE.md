# CLAUDE.md

This is a small Express REST API with `/users` and `/health` endpoints, using an in-memory data store.

## Commands

- `npm run dev` — start the development server.
- `npm test` — run all tests.
- `npm run lint` — check code style.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules.
- Write tests using `node:test`, `node:assert`, and `supertest`.
- Access data only through functions exported from `db/store.js`.
- Never read `.env` or expose secrets.

## Architecture

- `server.js` — creates the Express app, mounts routes, and starts the server.
- `routes/` — contains separate route files for each resource (`users.js`, `health.js`).
- `db/store.js` — handles data storage using an in-memory store.
- `tests/` — contains API tests.
