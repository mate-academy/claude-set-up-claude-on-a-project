# Notes

## What's in CLAUDE.md, and what I left out

I kept four short parts: a one-line description, the three commands I actually run (`dev`, `test`, `lint`), conventions and a short architecture map. The conventions are the things Claude can't reliably guess from one file: CommonJS instead of ES modules, `node:test` + supertest instead of Jest, all data access through `db/store.js`, and the `{ "error": ... }` response shape. Each one is written as "do X, not Y" so Claude can follow it without asking.

I left out anything Claude can see by reading the code (the list of endpoints, the sample users, dependency versions), the course instructions from the README, and anything secret: no values from `.env`, only the note that it must not be read. The file stays short so every line is worth loading into each session.

## Permission rules

- **allow:** `npm test` and `npm run lint` — safe, read-only checks I run all the time, so Claude shouldn't have to ask each time.
- **ask:** `git push` — pushing changes the shared repo, so I want to confirm each one.
- **deny:** reading `.env`, `git push --force` / `-f`, and `rm -rf`.

Without the deny rules Claude could read real secrets from `.env` into the conversation, overwrite the remote history with a force-push, or delete files in a way that can't be undone.

## Verification

To check in a fresh `claude` session: `/memory` should show `CLAUDE.md` as loaded, `/permissions` should list the allow, ask and deny rules above, and "How do I run the tests here?" should be answered with `npm test` from CLAUDE.md.
