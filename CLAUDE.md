# Project Overview
Backend service with routing and data store modules.

## Commands
- `npm run dev` — run development server
- `npm test` — run tests
- `npm run lint` — run linter

## Conventions
- Use `db/store.js` for data access instead of querying or mutating data directly inside route handlers.
- Keep one route file per resource inside `routes/` instead of putting all endpoints in a single file.

## Architecture
- `server.js` — application entry point
- `routes/` — one route file per resource
- `db/store.js` — data access layer
