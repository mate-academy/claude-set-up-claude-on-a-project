# Notes: setting up Claude Code on this project

## What's in CLAUDE.md, and what I left out

**Kept:**
- A one-line description of the project.
- **Commands** for dev, test and lint, plus how to run a single test file or tests by name. The test runner is `node:test`, not Jest, and Claude would otherwise guess wrong.
- **Conventions** that the code follows but that a newcomer could easily break:
  - CommonJS only
  - routes access data only through `db/store.js`
  - errors returned as `{ error }`
  - ids converted with `Number(req.params.id)`
  - `// METHOD /path` comments above handlers
  - tests use `supertest` against the exported `app`

  Each rule is written as "do X, not Y", so Claude can follow it without asking.
- **Architecture:** how `server.js` mounts one router per resource and exports `app` without listening, which is why tests can import it. It also says the in-memory store is shared by every test in a run, which isn't obvious from any single file.

**Left out:**
- A file-by-file listing. Claude can find that by reading the code, and it would go stale.
- General advice ("write tests", "handle errors"). It applies to every project and wouldn't change Claude's behaviour here.
- The course instructions and setup steps from the README. They're one-off tasks, not rules for working in the code.
- Anything from `.env`. CLAUDE.md is committed and loaded into every session, so secrets don't belong there.

## Permission rules

| Type | Rules | Reason |
|---|---|---|
| allow | `npm test`, `npm run lint`, `npm run dev`, `node --test`, `git status/diff/log` | Run constantly, read-only or local, and can't damage anything, so prompts would only slow things down. |
| ask | `git push`, `npm install` | A push publishes work, and an install changes dependencies and the lockfile. Both are worth a look first. |
| deny | `Read(./.env)`, `Edit(./.env)`, `git push --force` / `-f`, `git reset --hard` | Protect secrets, shared history and uncommitted work. |

**Without the deny rules:**
- Claude could read `.env` while "looking around" the project. The secrets would then be in the conversation and could end up in a summary, a commit message or a PR.
- A force-push could overwrite other people's commits on the remote.
- `git reset --hard` could throw away uncommitted work, including files like this one.

Deny wins over allow and ask, so these hold in every permission mode.

**Known gap:** `Read(./.env)` only covers Claude's file tools. A shell command like `cat .env` isn't blocked by it, so the rule reduces accidents rather than guaranteeing anything.

## Fix to .gitignore

Every line after `node_modules/` had leading spaces, and git treats leading spaces as part of the pattern. As a result, `.env` and `.claude/settings.local.json` were **not** being ignored, even though the README says they were. I removed the spaces and checked with `git check-ignore`: `.env` and `settings.local.json` are now ignored, while `.claude/settings.json` and `.env.example` are still tracked.

## Verification

- [ ] `/memory` lists `./CLAUDE.md` as loaded in a fresh session
- [ ] `/permissions` shows the allow, ask and deny rules above
- [ ] Asking "How do I run the tests here?" gets an answer from CLAUDE.md
