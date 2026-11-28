# Claude Course Starter My version

A starter Express API for the Claude Code course projects, with /users and /health endpoints.

## Commands
- Install packages: `npm install`
- Start the server: `npm start`
- Start with auto-restart on file changes: `npm run dev`
- Run the tests: `npm test`
- Check code style: `npm run lint`

## Conventions
- Use CommonJS (`require` / `module.exports`), not `import`.
- Return errors as JSON `{ error: "message" }` with the right status code (400 bad input, 404 not found); return 201 when something is created.
- Route handlers never access data directly; they call functions from `db/store.js`.
- Put a one-line comment above each route stating its method, path, and purpose.

## Architecture
- `server.js`: creates the Express app, enables JSON parsing, mounts `/users` and `/health`, and exports `app` (it only calls `listen` when run directly, so tests never open a port).
- `routes/`: one Express router per resource, each exported and mounted in `server.js`. `users.js` handles list, fetch-by-id, and create; `health.js` is a liveness check returning `{ status: "ok" }`.
- `db/store.js`: a tiny in-memory data store standing in for a real database; it exposes `getAllUsers`, `getUserById`, and `createUser`, and its data resets on every server restart.