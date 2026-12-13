# CLAUDE.md

Small Express REST API (users + health check). `server.js` builds and exports the app; data lives in memory in `db/store.js` and resets on every restart.

## Commands

- `npm run dev` — start the API on http://localhost:3000 with auto-reload
- `npm test` — run all tests (Node's built-in runner, `node --test`)
- `npm run lint` — ESLint; CI runs lint then tests on every push and PR, so both must pass

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules (`import` / `export`). ESLint parses files as scripts and will reject `import`.

Folder-specific rules live in `routes/CLAUDE.md` and `tests/CLAUDE.md`.
