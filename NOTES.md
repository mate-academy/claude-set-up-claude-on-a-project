# Notes

## What's in CLAUDE.md, and what I left out

`CLAUDE.md` has four short parts:

- **Description:** one line saying this is an Express REST API for users, backed by an in-memory store.
- **Commands:** `npm run dev`, `npm test` and `npm run lint`, so Claude runs the project's real scripts and doesn't guess.
- **Conventions:** rules Claude can't reliably work out from one file and would otherwise get wrong or ask about:
  - use CommonJS, not ES modules
  - only `db/store.js` touches the `users` array
  - errors are returned as `res.status(code).json({ error })`
  - route IDs are converted to numbers before they reach the store
  - tests use `node:test` and `supertest` against the exported app, and never call `app.listen`
- **Architecture:** a few lines on how `server.js` exports the app, the one-router-per-resource layout in `routes/`, and the fact that data resets on restart.

I left these out on purpose:

- **Things Claude can read from the code:** dependency versions, the list of every route, and what each store function does. Copying them in only adds length, and the copy goes stale when the code changes.
- **Setup and course instructions from the README:** they're for people, not for Claude while it works on the code, and they're long.
- **Secrets and config values:** nothing from `.env`. `CLAUDE.md` is committed and loaded into every session, so a secret there would leak.
- **One-off tasks and to-dos:** they only matter once, and in a file read every session they would only add noise.

## Permission rules

`.claude/settings.json`:

- **allow** `Bash(npm test:*)` and `Bash(npm run lint:*)`: both are safe, read-only checks that I run all the time, so Claude can run them without asking.
- **ask** `Bash(git push:*)`: pushing affects the shared remote, so I want to confirm each push.
- **deny** `Bash(git push --force:*)` and `Read(./.env)`.

What could go wrong without the deny rules:

- **Force-push:** `git push --force` overwrites the remote branch's history. If Claude tried to "fix" a rejected push or a messy rebase this way, it could wipe out commits that other people (or I) pushed, and they can be hard to get back. The ask rule alone isn't enough, because one quick "yes" to a confirmation prompt could still allow it. The deny rule means it can't happen at all.
- **Reading `.env`:** `.env` holds real secrets such as database URLs and API keys. If Claude reads it, those values end up in the conversation, where they could be copied into code, logs, commits or a message. Claude only needs `.env.example` to know which variables exist.

  This matters even more here because the repo's `.gitignore` lists `.env` with leading spaces (`   .env`), and git treats those spaces as part of the pattern. As a result, `.env` is **not** actually ignored right now, so a real `.env` could be committed by accident.

## Verification

- `/memory` shows `./CLAUDE.md` loaded.
- `/permissions` lists the allow, ask and deny rules above.
- When I asked "How do I run the tests here?" in a fresh session, Claude answered `npm test` straight from `CLAUDE.md`.
