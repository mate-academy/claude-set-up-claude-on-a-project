# NOTES

## CLAUDE.md: what I included and left out

I included the things Claude can't easily guess from a quick look: the exact commands (including how to run a single test with Node's built-in test runner), the conventions that would break lint or tests if ignored (CommonJS only, `node:test` with `supertest`, the JSON `{ error }` format), and a short architecture note (`server.js` exports `app` and only listens when run directly, one router per resource, all data goes through `db/store.js`).

I left out a file-by-file listing, generic advice such as "write clean code", and anything from the README that is course instructions rather than project knowledge. I also left out any secrets. Claude can find the obvious parts of the code by reading it, so a shorter file keeps the important rules visible.

## Permission rules (`.claude/settings.json`)

- **Allow `npm test` and `npm run lint`:** I run these constantly, and they only read code and report results. Allowing them means Claude can check its own work without asking every time.
- **Ask for `git push`:** pushing publishes work to a shared place, so I want to confirm each time.
- **Deny reading `.env`:** this file holds real secrets (passwords, database URLs, API keys) on a real project.
- **Deny `git push --force`:** a force-push can overwrite other people's commits on the remote.

## What could go wrong without the deny rules

Without the `.env` rule, Claude could read the file and put its secrets into the conversation, where they could be logged or sent to a service. Without the force-push rule, one wrong command could erase commits on the remote branch, and that is hard to undo.

## Verification

<!-- Fill this in after you check it yourself in a fresh Claude Code session: -->
- `/memory` showed `CLAUDE.md` loaded: TODO (confirm, then edit this line)
- `/permissions` showed my allow / ask / deny rules: TODO (confirm, then edit this line)
