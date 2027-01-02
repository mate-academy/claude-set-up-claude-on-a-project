# Notes

## What is in CLAUDE.md, and what was left out

`CLAUDE.md` has a short description, the commands used most often (including how to run a single test), three conventions, and a brief architecture section. The focus is on things that are easy to get wrong: the project uses CommonJS and `node:test`, routes only reach data through `db/store.js`, `server.js` exports `app` without starting a server during tests, and `.env` is not loaded automatically.

It leaves out a full file listing, the list of endpoints, and generic advice, because Claude can see those in the code and every extra line makes the important ones easier to miss. It also leaves out secrets and one-off tasks, because the file is shared and loaded every session.

## Permission rules

- **Allow** `npm test`: it is safe and runs often, so a prompt each time only adds friction.
- **Ask** before `git push`: pushing makes work visible to others, so it should be confirmed.
- **Deny** reading `.env`: without this, real secrets could end up in a session's context or output.
- **Deny** `git push --force`: without this, a force-push could overwrite history on the remote.

The force-push rule matches commands that start with `git push --force`. Variants such as `git push -f` get the "ask" prompt instead of being blocked.

## Verification

- `claude --version` runs (2.1.358).
- A fresh, non-interactive session asked "how do I run the tests here?" answered `npm test` and named `CLAUDE.md` as its source.
- That session also reported that the allow rule is ignored until the folder's trust prompt is accepted in an interactive session.

## Known issue

Most entries in `.gitignore` start with spaces, so git does not match them, and `.env` and `.claude/settings.local.json` are not actually ignored. It was left unchanged because it is outside this assignment, but it should be fixed before anyone creates a `.env` file.
