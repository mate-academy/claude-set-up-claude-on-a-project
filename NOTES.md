# Notes

## CLAUDE.md

**What's in it:** a one-line description, the three commands used most often (plus how to run a single test), the architecture, and a few conventions. I kept only what Claude would otherwise have to work out or could get wrong: `server.js` must keep its `require.main` guard so tests can import `app`, routes go through `db/store.js`, the project is CommonJS, and the tests share one store.

**What I left out:** a list of every endpoint and file (obvious from the code), setup steps and course instructions (already in the README), general advice like "write clean code" (not actionable), one-off tasks, and anything from `.env`. The file is loaded in every session, so each extra line costs context and makes the important rules easier to miss.

## Permissions

- **Allow** `npm test` and `npm run lint`: safe, run constantly, and not worth a prompt each time.
- **Ask** `git push`: it changes something other people see, so I want to confirm it.
- **Deny** reading `.env` and `git push --force`.

**Without the deny rules**, Claude could read `.env` while debugging and real secrets would end up in the conversation, or even in code or a commit. A force-push could overwrite remote history and lose someone's commits.

**Limits:** the force-push rule matches the start of the command, so `git push origin main --force` or `git push -f` is not denied. It still falls under the `git push` ask rule, so I see it before it runs.

The `.env` deny rule is also not a replacement for `.gitignore`. The `.env` line there is indented, so Git doesn't match it and the file is currently not ignored. I left it alone because this task is limited to the setup files.

## Verification

- `claude --version` prints 2.1.358.
- A fresh session answered "How do I run the tests here?" from `CLAUDE.md`, including the single-test command.
- A fresh session that tried to read `.env` was blocked by the permission settings.
- `npm test` (4 tests) and `npm run lint` pass.
- `/memory` lists the loaded `CLAUDE.md` and `/permissions` lists the rules. The two fresh-session checks above confirm the effect of both: the answer came from `CLAUDE.md`, and the `.env` deny rule was enforced.
