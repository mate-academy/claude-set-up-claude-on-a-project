# NOTES

## CLAUDE.md

- **Project description.** I added a one-line description so Claude knows what the project is before it reads any code.
- **Conventions.** I added two rules that Claude cannot infer from the code alone:
  - Route handlers get data only through `db/store.js`, so the data layer stays in one place.
  - `server.js` keeps the `require.main === module` guard and never calls `listen` on import, so the tests do not open a port.
- **Commands.** I kept the commands I run most often, so Claude does not have to ask how to run tests or lint.
- **Left out.** I did not add secrets, one-off tasks, or long documents. `CLAUDE.md` is loaded into every session, so every extra line costs context.

## .gitignore

- I deliberately removed the leading spaces before the patterns. Git read them as part of the pattern, so the rules did not work and `.env` was not ignored.

## Permission rules (`.claude/settings.json`)

- **allow:** `npm test` and `npm run lint`. I run these often, and they are safe.
- **ask:** `git push`. I want to confirm each push.
- **deny:** `Read(./.env)`, `git push --force`, and `git push -f`.

Without the deny rule for `.env`, Claude would have access to that file. It could read the secrets and work with them, including putting them into the conversation or a commit. The force-push rules stop a history rewrite on the shared branch.

## Verification

- **`/permissions`** shows the allow, ask, and deny rules from `.claude/settings.json`.
- **`/memory`** lists the instruction files loaded in a session started from the project folder. A headless check confirmed both `DevOps/CLAUDE.md` (parent folder) and the project's `CLAUDE.md` are loaded.
