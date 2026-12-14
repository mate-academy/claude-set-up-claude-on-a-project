# Notes

## What is in CLAUDE.md, and what I left out

I included a one-line description, the commands used most often (including how to run a single test), a short architecture overview, and the project's conventions. I focused on things Claude could easily get wrong: CommonJS instead of ES modules, `node:test` instead of Jest, the `{ error: "<message>" }` response shape, converting ids to numbers, and keeping data access in `db/store.js`.

I left out a full file listing, a description of every endpoint, and general advice like "write clean code", because Claude can read those from the code or doesn't need them. I also left out secrets and one-off tasks. The file is loaded in every session, so each extra line takes up context and makes the important rules easier to miss.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They are safe and run often, so a prompt each time would only slow work down.
- **Ask:** `git push`, because it affects the shared remote and I want to confirm it.
- **Deny:** reading or editing `.env`, `cat .env`, and force-pushing (`--force` and `-f`).

Without the deny rules, Claude could read real secrets into the conversation, from where they could end up in code, logs or a commit. It could also overwrite `.env`, or force-push over teammates' commits on the remote. The Bash rules match how a command starts, so they don't catch every variant (`git push origin main --force`, for example, only hits the ask rule). They are a safety net, not a complete guarantee.

## Verification

In a fresh session, `/memory` opened the project's `CLAUDE.md`, and Claude answered "How do I run the tests here?" correctly from it.
