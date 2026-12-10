# Notes

## CLAUDE.md Choices

I kept a one-line project summary along with three focused sections: **Commands** (`npm run dev`, `npm test`, single-test `--test-name-pattern` flag, `npm run lint`), **Conventions** (CommonJS `require`/`module.exports` over ESM, double quotes with semicolons, data access strictly through `db/store.js` helpers, `{ error }` JSON responses with status codes, route header comments, and `supertest` usage without `app.listen`), and **Architecture** (`server.js` → `routes/` → `db/store.js` in-memory shared state).

I deliberately left out the boilerplate intro, course background, ESLint config internals (like ignored `req`/`res`/`next` arguments), and one-off notes about `.env.example`, because Claude can infer those directly from `.eslintrc.json` and the codebase without adding noise to every prompt.

## Permissions & Verification

In `.claude/settings.json`, I added **allow** rules for frequent verification commands (`npm test`, `npm run lint`, `node --test`), an **ask** rule for `git push` so remote updates always require confirmation, and **deny** rules blocking `Read(./.env)` / `Read(./.env.*)` and `git push --force`.

Without the deny rules, Claude could inadvertently read local secrets from `.env` into conversation context (exposing credentials to the model or logs) or run a force-push that rewrites shared Git history and overwrites teammates' commits.

In a fresh Claude Code session, I verified with `/memory` that `CLAUDE.md` is loaded, confirmed with `/permissions` that all allow/ask/deny rules are active, and tested that Claude answers how to run tests directly from `CLAUDE.md`.