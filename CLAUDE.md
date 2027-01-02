# CLAUDE.md

Small Express 4 JSON API (Node, CommonJS) with in-memory data. Base project for the Claude Code course.

## Commands

```
npm run dev      # API on http://localhost:3000, restarts on change
npm test         # node --test (tests/*.test.js)
npm run lint     # eslint
```

Single test by name: `node --test --test-name-pattern="POST /users" tests/users.test.js`

Run lint and tests before calling a change done.

## Architecture

- `server.js`: builds the Express app, mounts routers, and calls `listen` only when run directly. It exports `app` for tests, so keep that guard.
- `routes/`: one router per resource. A new resource gets its own file and a mount line in `server.js`.
- `db/store.js`: the only data layer, an in-memory array that resets on restart. Routes call the store, never the array.
- `tests/`: `node:test` with `supertest` against the exported `app`. The store is shared, so don't assume an empty dataset.

## Conventions

- CommonJS only: use `require` / `module.exports`, not `import`.
- Errors return `{ "error": "..." }` with an explicit status code.
- Unused params: prefix with `_` rather than disabling the lint rule.