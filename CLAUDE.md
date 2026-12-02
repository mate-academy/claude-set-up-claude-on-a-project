# CLAUDE.md

Node.js + Express REST API for managing tasks (CRUD).

## Commands
- `npm run dev`: start the server with auto-reload
- `npm test`: run the tests
- `npm run lint`: check code style (run before committing)

## Conventions
- Use `async/await`, not `.then()` chains.
- Access data only through `db/store.js`; never read or write data directly in routes.
- Use `const`/`let`, never `var`.
- Return errors as JSON `{ "error": "message" }` with the correct HTTP status, not as plain text.
- Add a test in `tests/` for every new route.

## Architecture
- `server.js`: entry point; creates the app and mounts the routes.
- `routes/`: one route file per resource (e.g. `routes/tasks.js`).
- `db/store.js`: the only data-access layer.