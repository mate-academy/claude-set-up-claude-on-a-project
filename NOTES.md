# Notes: setting up Claude Code on this project

## What's in CLAUDE.md, what's left out, and why

CLAUDE.md holds what Claude can't work out quickly from one file, or would likely get wrong. That covers the commands (including how to run a single test, and that CI runs lint and then tests on Node 22). It explains the architecture: `server.js` exports `app` and only calls `listen()` when run directly, and `db/store.js` is the only data layer, holding an in-memory store that tests share. It also lists the conventions: CommonJS only, handlers go through the store, errors as `{ error }` JSON with 400/404/201, `node:test` + supertest, and never touching `.env`.

I left out anything Claude can read for itself in a few seconds: a file-by-file listing, the full list of endpoints, dependency versions and generic advice like "write clean code." All of that either goes stale as the code changes or adds no value. A short file is cheaper to load every session, and the rules that matter don't get lost in noise.

## Permission rules, and what could go wrong without the deny rules

In `.claude/settings.json`:

- **Allow:** `npm test`, `npm run lint` and `node --test`. These are safe and run all the time, so they shouldn't prompt.
- **Ask:** `git push` and `npm install`. Pushing reaches the shared remote, and installing changes dependencies and runs package scripts, so I want to approve each one.
- **Deny:** reading or editing `.env`, `git push --force` / `-f` and `rm -rf`.

Without the deny rules, Claude could read `.env` while debugging config. That would put real secrets into its context, where they could end up in logs, commits or requests to outside services. It could also edit `.env` and quietly break someone's local setup. A force push could overwrite teammates' commits on the remote, and a careless `rm -rf` could delete work that was never committed. Deny rules block these actions outright, even in auto mode or if I approve something by accident. An "ask" rule only works if I read every prompt carefully.

## Verification

`/memory` showed CLAUDE.md loaded, and `/permissions` showed the configured rules.
