# NOTES

## What's in CLAUDE.md, and what I left out

`CLAUDE.md` has four short parts: a one-line description, the three commands I run (`dev`, `test`, `lint`), four "use X, not Y" conventions, and a three-line architecture map. Each convention comes from the code itself: CommonJS because ESLint parses files as scripts, one `express.Router()` per resource with JSON `{ error }` responses, data access only through `db/store.js`, and tests written with `node:test` + `supertest` against the exported `app`. I wrote them as direct rules so Claude can follow them without asking.

I left out anything Claude can see quickly by reading the code, such as the list of endpoints, the seed users, the Express version and how `server.js` avoids opening a port in tests. These go stale and use up context in every session. I also left out secrets and `.env` values, the course instructions from the README, and one-off notes. They're either sensitive or only matter for a single task.

## Permission rules, and why the deny rules matter

- **Allow:** `npm test`, `npm run lint`, `npm run dev`. These are safe and run all the time, so prompting for them every time only slows things down.
- **Ask:** `git push`. Pushing is visible to other people and hard to undo, so I want to approve each one.
- **Deny:** reading `.env` / `.env.*`, `git push --force`, and `rm -rf`.

Without the deny rules, Claude could read `.env` while debugging config, and real secrets would then end up in the conversation, which is sent to the model and could be pasted into code or commit messages. A force-push could overwrite commits on a shared branch. A wrong `rm -rf` could delete files that aren't in git, and those can't be recovered.

The `Read` deny rules only cover Claude's Read tool, so a shell command like `cat .env` would still prompt. It isn't silently blocked. `Read(./.env.*)` also blocks `.env.example`, which holds no secrets. I accept that cost for a simpler rule. Also, the repo's `.gitignore` indents every line after the first, and git treats the leading spaces as part of the pattern, so `.env` is **not** actually git-ignored. That should be fixed separately.

## Verification

I checked the setup in a fresh Claude Code session started from the project root:

- `/memory` listed and opened `./CLAUDE.md`, so the project file is loaded.
- `/permissions` showed my allow, ask and deny rules from `.claude/settings.json`.
- Asked "How do I run the tests here?", Claude answered `npm test`, taken from `CLAUDE.md`.
