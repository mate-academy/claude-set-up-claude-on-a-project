# Claude Code Setup Notes

## CLAUDE.md

The root `CLAUDE.md` contains:

- **Project overview:** a starter Express API (CommonJS, Node 22 in CI) with a users resource and a health check, backed by an in-memory store.
- **Commands:** `npm run dev`, `npm test`, `npm run lint`, and how to run a single test file or test name with `node --test`. CI runs lint and then test.
- **Architecture:** `server.js` exports `app` and only calls `listen` when run directly. There is one router per resource in `routes/`. `db/store.js` is the in-memory data layer. Tests use `node:test` and `supertest`.
- **Conventions:**
  - CommonJS, not ES modules.
  - Routes access data only through `db/store.js`.
  - Errors use the `{ error: "message" }` shape.
  - New resources get their own route file and test file.
  - Only args named `_`, `req`, `res` or `next` are exempt from the unused-variable lint warning.

Left out: anything obvious from the code, one-off notes, and anything sensitive.

## Permissions (`.claude/settings.json`)

- **allow:**
  - `Bash(npm test:*)` and `Bash(npm run lint:*)` run without prompting. They are safe, read-only checks that are used constantly.
- **ask:**
  - `Bash(git push:*)` asks for confirmation each time, because pushing publishes work.
- **deny:**
  - `Read(./.env)` stops Claude reading local secrets.
  - `Bash(git push --force:*)` blocks force-pushes, which can overwrite remote history.

Without the deny rules, Claude could read secrets from `.env` or rewrite shared git history.

## Verification

- `/memory` confirmed that the root `CLAUDE.md` is loaded.
- `/permissions` displayed the configured allow, ask and deny rules.
- Asking "How do I run the tests in this project?" returned `npm test`, answered from `CLAUDE.md`.
