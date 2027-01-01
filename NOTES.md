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
- **Deny** reading `.env` and force-pushing (`--force` and `-f`), wherever the flag appears in the command. This also blocks `--force-with-lease`.

**What could go wrong without the deny rules:** Claude could read real secrets into its context and repeat them in output or code. A force-push could overwrite commits on the remote, including other people's work.

**Limits:** the force-push rules match the command text, so they cover `git push origin main --force` but not other ways to force a push, such as `git push origin +main`. That should still trigger the "ask" rule. The `.env` rule does not stop a script that opens the file itself.

## Verification

- [x] `claude --version` runs: `2.1.358 (Claude Code)`
- [x] `/memory` shows the project `CLAUDE.md` as loaded: "Project instructions: Checked in at ./CLAUDE.md"
- [x] `/permissions` shows the allow, ask and deny rules: 2 allow, 1 ask and 6 deny rules from `.claude/settings.json`
