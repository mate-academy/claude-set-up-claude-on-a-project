# CLAUDE.md

A small Express API for users and health checks, used as the practice project for setting up Claude Code.

## Commands

- Install: `npm install` (Node 22 in CI)
- Start API on http://localhost:3000: `npm start`
- Dev server with auto-restart: `npm run dev`
- Run all tests: `npm test` (runs `node --test`)
- Run one test file: `node --test tests/users.test.js`
- Run one test by name: `node --test --test-name-pattern="GET /health" tests/users.test.js`
- Lint: `npm run lint` (ESLint over the whole repo)

CI (`.github/workflows/ci.yml`) runs `npm install`, then `npm run lint`, then `npm test`, on every push and pull request. Make sure both pass locally before pushing.

## Conventions

- Route handlers get data only through `db/store.js` functions. Never touch the `users` array from a route, and never write to it from outside the store.
- Keep the `require.main === module` guard in `server.js` and export `app` from it. Never call `app.listen` on import, or the tests will open a port.

## Architecture

- `server.js` builds the Express `app`, mounts the routers, and exports `app`. It calls `listen` only when run directly (`require.main === module`). Tests import `app` through supertest, so they never open a port. Keep that guard when editing the entry point.
- Each resource gets one router in `routes/` (`users.js`, `health.js`), mounted in `server.js` under its path prefix.
- `db/store.js` is the only data layer. Routes call its functions (`getAllUsers`, `getUserById`, `createUser`) and never touch the data array directly. Data lives in memory and resets on restart. Ids come from a module-level counter, so a new data source must keep ids unique.
- Tests live in `tests/` and exercise the HTTP API end to end through `app`. Add new route tests there in the same style.

## Gotchas

- ESLint config is `.eslintrc.json`, based on `eslint:recommended`. Unused function arguments named `_`, `req`, `res`, or `next` are allowed.
