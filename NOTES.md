# Notes 

## What I put in my CLAUDE.md

- **Description:** one line saying this is a small Express REST API with an in-memory store.
- **Commands:** `npm run dev`, `npm test` and `npm run lint`, the ones I run most often.
- **Conventions:** use CommonJS, not ES modules; use `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- **Architecture:** `server.js` is the entry point and only listens when run directly; `routes/` has one file per resource.

## What I deliberately left out, and why

- **Secrets and environment values, for security.** There are no passwords, tokens, API keys or contents of `.env`. `CLAUDE.md` is committed to git, so anyone with access to the repo can read it, and it is loaded into Claude's context every session. A secret there would be exposed in both places and would stay in the git history even after being deleted.
- **Details that are obvious from the code, and one-off notes.** This is not about security: a shorter file is easier to follow and keep up to date.

## Which permission rules I added

These are in `.claude/settings.json`:

- **Allow:** `npm test` and `npm run lint`. They are safe and I run them often, so Claude doesn't need to ask each time.
- **Ask:** `git push`. It changes the shared remote, so I want to confirm it each time.
- **Deny:** reading `./.env`, and force-pushing (`git push` with `--force` or `-f`).

## What could go wrong without my deny rules

- **Reading `.env`:** Claude could read passwords or API keys into its context while working on something else. They could then end up in its output, in code, or in a commit.
- **Force-push:** Claude could overwrite the history of a remote branch and wipe out other people's commits. With only the ask rule, one careless approval would be enough.
