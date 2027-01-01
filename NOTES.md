# Notes

## CLAUDE.md

**What I put in:** a one-line description, the commands used most often (including how to run a single test), three conventions, and a short architecture note. I focused on things Claude could get wrong by guessing, such as using Jest instead of `node:test`, or expecting `.env` to load automatically.

**What I left out:**

- The CI steps and the fact that data resets on restart, because `ci.yml` and `db/store.js` already say so.
- Course details, because they don't help anyone working on the code.
- My camelCase/CAPS naming rule, because it is a personal preference and lives in my global `CLAUDE.md`.

## Permission rules

- **Allow** `npm test` and `npm run lint`: they are safe and run often, so prompts would only slow things down.
- **Ask** before `git push`: it affects the shared remote, so I want to confirm each one.
- **Deny** reading `.env` and force-pushing (`--force` and `-f`).

**What could go wrong without the deny rules:** Claude could read real secrets into its context and repeat them in output or code. A force-push could overwrite commits on the remote, including other people's work.

**Limits:** the force-push rules match the start of the command, so `git push origin main --force` is not denied, but it should still trigger the "ask" rule. The `.env` rule does not stop a script that opens the file itself.

## Other change

I also fixed `.gitignore`. Its entries were indented, so Git was not ignoring `.env` even though the README says it does.

## Verification

- [ ] `claude --version` runs
- [ ] `/memory` shows the project `CLAUDE.md` as loaded
- [ ] `/permissions` shows the allow, ask and deny rules
