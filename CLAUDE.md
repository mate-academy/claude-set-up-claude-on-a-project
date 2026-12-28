# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express REST API for managing users, backed by an in-memory store.

## Commands

- `npm run dev`: start the API on http://localhost:3000.
- `npm test`: run all tests.
- `npm run lint`: check code style with ESLint.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules.
- Keep data access in `db/store.js`; routes must not access the `users` array directly.
- Return error responses using `res.status(<code>).json({ error: "<message>" })`.
- Convert route IDs to numbers before passing them to store functions.
- Tests use `node:test`, `node:assert` and `supertest` against `require("../server")`. Never call `app.listen` in tests.

## Architecture

- `server.js` builds and exports the Express app, mounts the `/users` and `/health` routers, and starts the server when run directly.
- `routes/<resource>.js` holds one `express.Router()` per resource.
- `db/store.js` provides an in-memory data store for users; data resets when the server restarts.
