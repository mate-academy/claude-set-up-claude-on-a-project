# Users API

Small Express API that serves user and health-check endpoints from an in-memory store.

## Commands

- `npm run dev` - start the API on http://localhost:3000
- `npm test` - run the tests
- `npm run lint` - check code style

## Conventions

- Read and write data through the helpers in `db/store.js`, not through arrays or objects kept in route files.
- Put each new resource in its own file in `routes/`, not in `server.js` or an existing resource's file.
- When you add or change a route, add or update its test in `tests/<resource>.test.js`.
- Run `npm test` and `npm run lint` before calling a change done, and fix failures instead of skipping tests or disabling lint rules.
- When you add a config variable, document it in `.env.example` with a placeholder value, not a real one.

## Architecture

- `server.js` - entry point; starts the API
- `routes/` - one file per resource (`users.js`, `health.js`)
- `db/store.js` - the only data layer; in memory, so data resets on every restart
- `tests/` - tests, named after the resource they cover
