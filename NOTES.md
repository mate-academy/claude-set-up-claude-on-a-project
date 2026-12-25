# Notes

## What I put in CLAUDE.md, and what I left out

I kept what Claude needs in most sessions: a one-line description, the three npm commands, five conventions and a short map of the project. The conventions matter most because the code alone doesn't state them. For example, Claude could easily keep data in a route file instead of going through `db/store.js`.

I left out a list of endpoints and dependencies, because Claude can read those from `routes/` and `package.json` and a copy would go out of date. I also left out setup steps, one-off tasks and anything from `.env`. The file is loaded every session, so each extra line costs context and makes the important rules easier to miss.

## Permission rules

- **Allow** `npm test` and `npm run lint`: I run them constantly and they are low risk, so approving them each time only slows things down.
- **Ask** before `git push`: it affects the shared repo, so I want to confirm each one.
- **Deny** reading `.env`: without this, real secrets could end up in Claude's context and from there in code, logs or a commit.
- **Deny** force-push: without this, one command could overwrite a teammate's commits on the remote. I used several patterns because the flag can come before or after the branch name, and can be written `-f`. They also block `--force-with-lease`.

The command rules are listed for both Bash and PowerShell, because each tool is matched separately.

Deny rules are checked first, then ask, then allow, so a force-push is blocked rather than just prompting.

These rules are not a complete barrier. A script that opens `.env` itself could still read it, and an unusually written git command could get past the patterns. Secrets still need to stay out of git.

## Verification

- `claude --version` printed `2.1.358 (Claude Code)`.
- `/memory` listed the project file: "Project instructions - Checked in at ./CLAUDE.md".
- `/permissions` showed my allow, ask and deny rules after I restarted Claude Code from the project root.
- "How do I run the tests here?" was answered with `npm test`.
- When Claude tried to push this branch, the `git push` ask rule stopped it and asked me to confirm, even in auto mode. I did not test the deny rules by attempting a force-push.
