
# CLAUDE.md

## Project
A small Express 4 REST API with user endpoints and a health check.

## Commands
- `npm run dev` — start the API.
- `npm test` — run the test suite.
- `npm run lint` — check code style.

## Architecture
- `server.js` creates the Express app, mounts the routers, and exports the app. It starts listening only when run directly.
- `routes/<resource>.js` contains one router per resource, mounted in `server.js`.
- `db/store.js` is the data layer. It stores data in memory, which resets when the server restarts.
- `tests/users.test.js` contains the sample user tests.

## Conventions
- Use CommonJS (`require` and `module.exports`), not ES modules (`import` and `export`).
- Keep each resource's routes in its own file under `routes/`.
- Access data through functions in `db/store.js`; do not access or modify the data directly from route files.
- Return errors as JSON with an `error` message and the appropriate HTTP status. Successful creates return `201`.
- Convert route ID parameters to numbers before looking them up in the store.
- Never read or commit `.env`. Use `.env.example` for sample configuration.
- Do not change app behavior unless asked.
