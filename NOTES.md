# Notes

## What's in CLAUDE.md and what I left out

I kept CLAUDE.md to four parts: a one-line description, the three commands I actually run (`dev`, `test`, `lint`), the conventions Claude could easily get wrong in this codebase, and a short map of where things live. The conventions are the most useful part: the project uses CommonJS, not ES modules; all data access goes through `db/store.js`; errors come back as `{ error: "..." }` with the right status code; and every endpoint change needs a `supertest` test. Without these, Claude would have to guess or ask.

I deliberately left out anything Claude can see by reading the code: the full list of endpoints, the sample users, the Express version, and the README setup steps. I also left out one-off task notes and anything from `.env`. Every extra line costs context in every session, so if a line doesn't change how Claude works, it doesn't belong.

## Permission rules

- **allow:** `npm test` and `npm run lint`. They're safe, read-only checks that I want Claude to run often without asking me each time.
- **ask:** `git push`. Pushing affects the shared repo and CI, so I want to confirm it every time.
- **deny:** reading `.env` / `.env.*`, `git push --force` / `-f`, and `rm -rf`.

Without the deny rules, Claude could read real secrets from `.env` into the conversation (and they could end up in logs or a commit), a force-push could overwrite teammates' history on the remote, and `rm -rf` could wipe files that aren't recoverable. The deny rules make these impossible even when auto mode is on.

## Verification

In a fresh session, `/memory` should list the project `CLAUDE.md` as loaded, and `/permissions` should show the allow / ask / deny rules above. Asking "How do I run the tests here?" should get `npm test` back straight from CLAUDE.md.
