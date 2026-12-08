# Claude Code guide

Small Express API with user endpoints and a health check. User data resets when the process restarts.

## Commands
- `npm run dev` starts the API in watch mode.
- `npm test` runs the Node test suite.
- `npm run lint` checks code with ESLint.

## Conventions
- Keep one Express router per resource in `routes/`. Mount routers in `server.js` instead of putting handlers there.
- Use `db/store.js` for user data. Do not keep a second copy of user state in a route.
- Keep `server.js` importable without opening a port so the Supertest tests can import the app.

## Architecture
`server.js` is the application entry point. It configures Express and mounts `/users` and `/health`. The `routes/` directory has one route file per resource. `routes/users.js` uses the in-memory store in `db/store.js`. `tests/users.test.js` checks the users API.
