# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Small Express 4 API (CommonJS, no build step) with an in-memory user store.

## Commands

```
npm run dev      # node --watch server.js, http://localhost:3000 (PORT env overrides)
npm test         # node --test (built-in runner, not Jest/Mocha)
npm run lint     # eslint . (eslint:recommended)
```

## Architecture

- `server.js` only assembles the app: `express.json()`, then mounts `routes/users.js` at `/users` and `routes/health.js` at `/health`. It calls `listen` only under `require.main === module` and exports `app`, so tests import it via `supertest` without opening a port. Keep that guard when editing.
- One router file per resource in `routes/`. Routers handle HTTP concerns (validation, status codes) and reach data only through `db/store.js`.
- `db/store.js` is an in-memory array seeded with two users. State resets on restart, and tests share it within one process, so a test that POSTs a user affects later tests in the same file.

## Conventions

- Use `require`/`module.exports`, not ES Modules `import`/`export` (ESLint is set to `sourceType: "script"`).
- Write tests with `node:test` + `node:assert` + `supertest`, not Jest or Mocha.
- Convert `req.params.id` with `Number()` before comparing it to store ids, not the raw string (store ids are numbers).
- Unused args named `_`, `req`, `res`, or `next` are exempt from `no-unused-vars`.
- `.env` is git-ignored (see `.env.example`); `.claude/settings.local.json` is personal and git-ignored.
