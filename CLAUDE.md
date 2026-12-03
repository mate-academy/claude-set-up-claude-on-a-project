# CLAUDE.md

Small Express REST API for users, used as the starter project for a Claude Code course.

## Commands

- `npm run dev` starts the API with auto-reload on http://localhost:3000.
- `npm test` runs all tests with Node's built-in test runner (`node --test`).
- `npm run lint` checks code style with ESLint.

## Conventions

- Load modules with CommonJS `require` / `module.exports`, not ES `import`.
- Test the API with `supertest` against the exported `app`; don't start a real server.

## Architecture

- `server.js` creates and starts the Express app and mounts the routers.
- `routes/` holds one file per resource (`users.js`, `health.js`).
- All data access goes through `db/store.js`.
