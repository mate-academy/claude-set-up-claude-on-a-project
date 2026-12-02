# Notes

## CLAUDE.md: what's in it and what's left out

**In:**
- A one-line description of the project.
- The commands I run often: dev, test, lint, plus how to run one test file or filter tests by name. I checked each command on Node 22. The first draft ran the filter as `node --test --test-name-pattern=... tests/`, and that fails because `node --test` doesn't accept a folder, so I fixed it.
- Conventions Claude couldn't safely guess:
  - CommonJS, not ES modules.
  - Data access only through `db/store.js`.
  - Convert path params with `Number()`, because the store compares ids with `===`. Skip this and a lookup quietly returns a 404.
  - Errors as `{ error }` JSON with the right status code.
  - Tests use `node:test` and supertest, and never Jest or a real server.
- A short architecture section:
  - `server.js` only calls `listen` when it's run directly.
  - One router per resource.
  - The in-memory store is shared by the tests in the same file.

**Left out:**
- A full file listing and descriptions of each endpoint. Claude can find these in seconds by reading the code.
- Generic advice like "write good tests".
- The course instructions from the README. They're for this one assignment, not for working in the codebase.
- Anything sensitive: no values from `.env`, only a note that `.env.example` lists the config.

## Permission rules

- **allow:** `npm test`, `npm run lint`, `node --test`. These only run checks and change nothing. I run them constantly, so a prompt every time would just slow things down.
- **ask:** `git push`. A push is visible to others and hard to undo, so I want to approve each one.
- **deny:** `Read(./.env)`, `Read(./.env.*)`, `git push --force`, `git push -f`.
  - Without the `.env` rules, Claude could read real secrets into the conversation, where they could be logged or end up in output.
  - Without the force-push rules, one wrong command could overwrite shared history on the remote. Deny takes priority over the `git push` ask rule, so I'm not even asked about a force-push.

## Verification

- In a fresh session, `/memory` listed the project `CLAUDE.md` as loaded.
- `/permissions` showed the allow, ask and deny rules from `.claude/settings.json`.
- When asked "how do I run the tests here?", Claude answered from `CLAUDE.md` without any extra explanation.
