# Express API

Minimal Node.js/Express REST API for health checks and user endpoints with an in-memory data store.

## Commands

- `npm run dev` — start the API server on `http://localhost:3000`
- `npm test` — run the test suite
- `npm run lint` — run ESLint code style checks

## Conventions

- Do not modify application source code (`server.js`, `routes/`, `db/`) unless explicitly requested.
- Keep one route file per resource in `routes/` and access data through `db/store.js` rather than duplicating in-memory state.
- Follow `.eslintrc.json` rules and keep `.env` out of version control.

## Architecture

- `server.js` — application entry point that starts the Express server.
- `routes/` — resource route modules (`users.js`, `health.js`).
- `db/store.js` — in-memory data helper used by route handlers.
- `tests/` — test suite (`users.test.js`).
