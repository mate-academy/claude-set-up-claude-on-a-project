# Notes

## What's in CLAUDE.md, and what I left out

I kept four short sections: a one-line description, the three commands I actually run (dev, test, lint), four conventions and a short architecture note. The conventions are rules Claude would otherwise have to guess: CommonJS, not ES modules; `node:test` + `supertest`, not Jest; data access only through `db/store.js`; and the JSON error format with status codes. Each one is phrased so Claude can follow it without asking. I also noted that CI runs lint and then tests, so Claude knows both have to pass.

I left out anything Claude can see quickly in the code: the full list of endpoints, the seed users, and dependency versions. I also left out the course instructions, because they're a one-off task and not a fact about the project. And I left out anything from `.env`. The file is loaded into every session, so every extra line costs context and makes the important rules easier to miss.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They're safe, read-only checks I run all the time, so Claude shouldn't have to ask for them.
- **Ask:** `git push`. Pushing shares my work with others, so I want to confirm it each time.
- **Deny:** reading `.env`, and `git push --force` / `git push -f`.

Without the deny rules, Claude could read `.env` and pull real secrets into the conversation, where they might end up in output, logs or a commit. A force-push could overwrite history on the remote and destroy other people's commits, and that's hard to undo. The deny list blocks both even if I approve something by accident.

## Verification

In a fresh session, `/memory` showed `CLAUDE.md` loaded from the project root, and `/permissions` listed the allow, ask and deny rules above. When I asked "How do I run the tests here?", Claude answered `npm test` using the file, without me explaining.
