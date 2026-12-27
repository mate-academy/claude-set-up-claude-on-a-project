# Notes

## CLAUDE.md

**What's in it:** a one-line description, the commands used most often (including how to run a single test), four conventions, and a short architecture section. I kept things Claude could easily get wrong: use CommonJS rather than ES modules, use `node:test` rather than Jest, go through `db/store.js` for data, and keep the guard in `server.js` that lets tests import the app without opening a port.

**What's left out:** a full file listing, the endpoint list, and general coding advice, because Claude can read those from the code or doesn't need them. The course steps stay in the README, and there are no secrets or one-off tasks.

## .gitignore fix

This PR also changes `.gitignore`, which isn't one of the listed deliverables. Every line after `node_modules/` was indented, and git treats leading spaces as part of the pattern, so `.env` and `.claude/settings.local.json` were not actually ignored by the repo. Removing the indentation fixed it, which I confirmed with `git check-ignore`. Neither file had been committed before.

## Permission rules

The rules are in `.claude/settings.json`:

- **Allow** `npm test` and `npm run lint`: safe checks that run often, so being asked each time only slows things down.
- **Ask** before `git push`: it publishes work to other people, so I want to confirm it each time.
- **Deny** reading `.env`, and `git push --force` / `-f`.

**Without the deny rules:** Claude could read real secrets from `.env` into the conversation, and from there they could end up in code, logs or a commit. A force-push could overwrite commits on the remote, including other people's work.

**Limits:** the force-push rules match the start of the command, so `git push origin main --force` isn't caught by them. It still hits the ask rule, so I would see it before it runs.

## Verification

- Asked a fresh Claude session, with its tools turned off, "How do I run the tests here?". It answered correctly from `CLAUDE.md`, including the single-test command and `node:test` rather than Jest.
- TODO: confirm that `/memory` lists `CLAUDE.md` and `/permissions` lists the allow, ask and deny rules.
