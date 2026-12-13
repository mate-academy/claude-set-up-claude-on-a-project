# NOTES

## CLAUDE.md: what's in, what's out

**In:** a one-line description, the three commands I actually run (`dev`, `test`, `lint`, noting CI runs lint + test), five conventions Claude can follow without asking (CommonJS not ESM, data access only through `db/store.js`, the `{ error }` JSON shape and status codes, `node:test` + supertest rather than Jest, a test for every endpoint change) and a short architecture map (`server.js` → `routes/` → `db/store.js`). These are the things Claude would otherwise guess wrong or have to rediscover each session.

**Out, on purpose:** endpoint-by-endpoint docs and the seed data (Claude can read the code in seconds), anything the linter already enforces, one-off tasks, and any secrets or values from `.env`. Every line costs context on every session, so if the code already says it clearly, it doesn't go in.

## Permission rules

- **allow:** `npm test`, `npm run lint`, and read-only git (`status`, `diff`, `log`). They're safe, run constantly, and prompting for them every time just slows the loop.
- **deny:** reading or editing `.env` (and its `.local`/`.production`/`.development` variants), `git push --force`, `git reset --hard` and `rm -rf`. `.env.example` is deliberately *not* denied so Claude can still see which config keys exist.
- **ask:** `git push`, `git commit` and `npm install` — legitimate, but they publish work or change dependencies, so I want to confirm each one.

**Without the deny rules:** Claude could read `.env` while "debugging config" and the real secrets would end up in the conversation context (and possibly in a commit, log or PR description). A force push could overwrite teammates' history on the shared remote, and `reset --hard` / `rm -rf` destroy uncommitted work with no undo.

## Verification

- `claude --version` → `2.1.319 (Claude Code)`.
- `npm test` (4/4 passing) and `npm run lint` both pass; `.claude/settings.json` is valid JSON.
- New session, `/memory` → shows `./CLAUDE.md` as loaded project memory.
- `/permissions` → the allow / deny / ask rules from `.claude/settings.json` are listed.
- Asked "How do I run the tests here?" → Claude answered `npm test` from CLAUDE.md without me explaining.
