# Notes

## What's in CLAUDE.md, and what I left out

I started from `/init` and kept four parts: a one-line description, the commands I actually run
(`npm run dev`, `npm test`, a single-test command, `npm run lint`), conventions, and a short
architecture section. The conventions are rules Claude can follow without asking: use CommonJS
not ES modules (ESLint is set to `sourceType: "script"`), go through `db/store.js` instead of
touching the data directly, return errors as `{ "error": "..." }` with 400/404, and test with
`node:test` + `supertest` against the exported `app` instead of starting a server.

In the architecture section I only kept things that take reading several files to work out: that
`server.js` only calls `listen` when run directly (which is why tests can import it), that each
resource gets its own route file, and that the in-memory store is shared between tests.

I left out a full file list and a description of every route, because Claude can see those by
reading the code. I left out setup steps like installing Node, because they're one-off. I left out
anything from `.env`, because secrets don't belong in a file that gets committed.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They only read code and run checks, and I run them all
  the time, so being asked every time just slows things down.
- **Ask:** `git push`. Pushing publishes my work, so I want to confirm each time.
- **Deny:** reading `.env`, and `git push --force` / `git push -f`.

Without the `.env` rule, Claude could read real secrets (passwords, API keys) into the
conversation, where they could end up in output or be sent somewhere. I checked it works: when I
asked Claude to `cat .env`, it refused because of the rule. Without the force-push rules, Claude
could overwrite the history on GitHub and wipe out commits for good.

## Verification

In a fresh session I ran `/memory`, and it listed `./CLAUDE.md` as loaded. `/permissions` showed my
allow, ask and deny rules. When I asked "How do I run the tests here?", Claude answered with
`npm test` and the single-test command from `CLAUDE.md`, without me explaining.
