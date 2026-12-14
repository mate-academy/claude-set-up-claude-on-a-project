# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A small Express 4 API (users and health endpoints) used as the starter for the Claude Code course. `README.md` holds the course assignment.

## Commands

```bash
npm install
npm run dev     # node --watch server.js, http://localhost:3000 (override with PORT)
npm test        # node --test
npm run lint    # eslint .

node --test tests/users.test.js                               # one test file
node --test --test-name-pattern="404" tests/users.test.js     # tests matching a name
```

CI (`.github/workflows/ci.yml`) runs lint, then tests, on Node 22 for every push and pull request.

## Architecture

- `server.js` builds the Express app, mounts one router per resource, and exports the app. It calls `listen` only under `require.main === module`, so tests can drive the app with supertest without opening a port. Keep that guard.
- `routes/<resource>.js` each export an `express.Router()`. A new resource needs a new file there and an `app.use` line in `server.js`.
- `db/store.js` is the only data layer: an in-memory stand-in for a database. State resets on restart, and tests in the same file share it.

## Conventions

- Use CommonJS (`require` / `module.exports`), not `import` / `export`. ESLint parses files as scripts, so ESM syntax fails lint.
- Read and write data through functions exported by `db/store.js`; routes don't hold or mutate data themselves.
- Return errors as `{ "error": "message" }` with the matching status code (400 for missing input, 404 for unknown id).
- Write tests with `node:test`, `node:assert` and supertest, not Jest or Mocha.
