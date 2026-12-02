# Notes: setting up Claude Code on this project

## What's in CLAUDE.md, and what I left out

I kept four parts: a one-line description, the three commands I actually run (`dev`, `test`, `lint`), an architecture section, and five conventions written as "use X, not Y" so Claude can follow them without asking. In the architecture section I spent the lines on things the code doesn't make obvious at a glance: `server.js` only listens when run directly (which is what lets the tests import `app`), all data goes through `db/store.js`, and new routes get their own file in `routes/`. The conventions cover the mistakes Claude would most likely make here: writing `import` instead of `require`, reaching for Jest instead of `node:test`, and inventing a different error format.

I deliberately left out anything Claude can read straight from the code: the list of dependencies, the license, the individual endpoints, the CI file, and `npm start` (it's `npm run dev` without the reload). I also left out one-off notes and anything sensitive. There are no real values from `.env`, only a rule never to read it. Every extra line costs context in every session, so a line had to change what Claude would do to stay.

## Permission rules, and what the deny rule prevents

- **allow:** `npm test` and `npm run lint`. They're safe, read-only checks I run constantly, so being asked each time is just friction.
- **ask:** `git push`. Pushing publishes work, so I want to confirm it every time.
- **deny:** reading or editing `.env`, and force-pushing (`--force` / `-f`). Deny rules win over allow and ask rules.

Without the `.env` deny rule, Claude could read the real secrets (database URLs, API keys) while "looking at the config" and repeat them in its output or a log. Without the force-push deny rule, one mistaken command could overwrite the remote branch and wipe out other people's commits. Asking for each push wouldn't be enough protection here, because it's easy to approve a prompt on autopilot.

## Verification

`claude --version` works (Claude Code v2.1.334, signed in). In a fresh terminal session, `/memory` showed "Project instructions — checked in at ./CLAUDE.md", so the file is loaded. `/permissions` listed my deny rules (`Read(./.env)`, `Edit(./.env)`, `Bash(git push --force:*)`, `Bash(git push -f:*)`) alongside the allow and ask rules. Asked "How do I run the tests here?", Claude answered `npm test` without me explaining anything, and it even repeated the note from `CLAUDE.md` that CI runs lint and then the tests on Node 22.
