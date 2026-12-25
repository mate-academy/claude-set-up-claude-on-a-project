# Notes

## What's in CLAUDE.md, and what I left out

I kept it to the four parts the project asks for: a one-line description, the four npm commands, six conventions and a short architecture note. The conventions are the rules Claude would otherwise have to guess or ask about: one router per resource mounted in `server.js`, all data access through `db/store.js`, JSON errors with `400`/`404` and `201` on create, CommonJS instead of ES modules, `node:test` and supertest instead of adding a new test framework, and never touching `.env`. I also noted that CI runs lint and tests on every push, so Claude checks both before committing.

I left out a file-by-file tour, the seed users, and the details of each endpoint, because Claude can read those from the code in seconds and they'd go stale. There are no secrets, setup steps for one machine, or one-off tasks in it.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They're safe, read-only checks I run constantly, so Claude shouldn't have to ask each time.
- **Ask:** `git push`, so nothing leaves my machine without me seeing it first.
- **Deny:** reading `.env`, and `git push --force` / `-f`.

Without the `.env` deny rule, Claude could read real secrets into a session, and from there they could end up in a log, a commit or a pasted snippet. That risk was bigger in this repo than it looked. The task says `.gitignore` already covers `.env` and `.claude/settings.local.json`, but in the original file those lines started with spaces, which git treats as part of the pattern. Testing with `git check-ignore -v` showed that the repo's `.gitignore` matched neither file. I removed the spaces, and both are now ignored. The force-push deny rule stops Claude from overwriting history on the remote, which can't easily be undone.

## Verification

I ran both commands in Claude Code from the project folder. `/memory` listed this project's `./CLAUDE.md` under "Project instructions". `/permissions` showed `npm test` and `npm run lint` under Allow, `git push` under Ask, and reading `.env`, `git push --force` and `git push -f` under Deny.
