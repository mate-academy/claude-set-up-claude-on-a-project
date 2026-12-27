# Notes

## CLAUDE.md

**What's in it:** a one-line description, the commands used most often (including how to run a single test), four conventions, and a short architecture section. I kept things Claude could easily get wrong: use CommonJS rather than ES modules, use `node:test` rather than Jest, go through `db/store.js` for data, and keep the guard in `server.js` that lets tests import the app without opening a port.

**What's left out:** a full file listing, the endpoint list, and general coding advice, because Claude can read those from the code or doesn't need them. The course steps stay in the README, and there are no secrets or one-off tasks.

## .gitignore fix

This PR also changes `.gitignore`, which isn't one of the listed deliverables. Every line after `node_modules/` was indented, and git treats leading spaces as part of the pattern, so `.env` and `.claude/settings.local.json` were not actually ignored by the repo. Removing the indentation fixed it, which I confirmed with `git check-ignore`. Neither file had been committed before.

## Permission rules

TODO: add once `.claude/settings.json` exists. Cover which rules were added, what could go wrong without the deny rule, and whether `/memory` and `/permissions` show everything loaded.
