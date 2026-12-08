# Notes

## What did you put in your CLAUDE.md, and what did you deliberately leave out, and why?

**Kept:**

- **A one-line description of the project.**
- **Commands:** `dev`, `test` and `lint`, plus how to run a single test with `--test-name-pattern`, which is easy to forget. I also noted that CI runs lint and then the tests on Node 22, so Claude knows both have to pass.
- **Conventions** that Claude would otherwise get wrong:
  - use CommonJS, not ES modules, because ESLint rejects `import`
  - use `node:test` + `supertest`, not Jest
  - never call `app.listen()` in tests
  - change data only through `db/store.js`
  - return errors in the `{ error }` JSON shape
  - never read `.env`

  Each rule is written as "do X, not Y", so Claude can follow it without asking.
- **Architecture:** a few lines on how the code is split (`server.js`, then `routes/`, then `db/store.js`), and the steps for adding a new resource.

**Left out:**

- **A file-by-file listing and endpoint details.** Claude can read those from the code, and they would go stale.
- **Code style, such as quotes and semicolons.** ESLint already enforces it.
- **Install and setup steps.** These are for people, and they are already in the README.
- **Secrets, real config values and one-off tasks.** CLAUDE.md is committed and loaded into every session, so every line in it should be useful in every session.

## Which permission rules did you add, and what could go wrong without your deny rule?

The rules are in `.claude/settings.json`, which is committed so the whole team shares them:

- **allow:** `npm run dev`, `npm test:*` and `npm run lint`. These are safe local commands that I run all the time, so Claude can run tests and lint without asking for approval each time.
- **ask:** `git push:*`. A push publishes code to the remote, so a person should confirm every push.
- **deny:**
  - **`Read(./.env)`:** without this rule, Claude could open `.env` while exploring or debugging. Any secrets in it would end up in the conversation, and from there in logs, commits or a PR description.
  - **`git push` with `--force` or `-f`:** without this rule, a force push could overwrite commits on a shared branch, and that is hard to undo. There are several patterns because the flag can come before or after the branch name. Deny rules take priority over ask, so a force push stays blocked even though ordinary pushes only need confirmation.

**Verification:** in a fresh session, `/memory` shows that `CLAUDE.md` is loaded, and `/permissions` lists the allow, ask and deny rules above.
