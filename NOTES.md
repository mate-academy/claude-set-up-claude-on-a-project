# Notes

## What I put in CLAUDE.md, and what I left out

I kept what Claude would otherwise have to work out or could get wrong:

- **Commands**: dev, test and lint, plus how to run a single test file or a single test, which `package.json` does not show.
- **Conventions**: CommonJS instead of ES modules, `node:test` instead of Jest or Mocha, and one shape for error responses. Without these, Claude could write code that works but does not match the project.
- **Architecture**: how `server.js`, `routes/` and `db/store.js` fit together, and a few traps, such as converting `req.params.id` to a number before looking up a user.

I left out the full file list and the details of each endpoint, because Claude can read them in the code. I also left out general advice, one-off tasks and anything secret. The file is loaded in every session, so each line should be useful.

## My permission rules

- **Allow** `npm test`: I run it often and it only runs the project's tests, so confirming it each time would slow me down.
- **Ask** before `git push`: it changes the shared repository, so I want to check first.
- **Deny** reading `.env` and force-pushing (`--force` or `-f`).

The command rules are written for both Bash and PowerShell because I work on Windows, where Claude can use either one.

Without the deny rules, Claude could read real secrets from `.env` into the conversation, or a force-push could overwrite commits on the shared repository. These rules match command patterns, so they are a safety net and do not replace checking what I approve.

## Verification

Checked on 2026-12-29 with Claude Code 2.1.358, in a new non-interactive session (`claude -p`) started in the project folder:

- **`CLAUDE.md` is loaded**: `/context` lists the project's `CLAUDE.md` under "Memory Files".
- **Claude uses it**: asked how to run the tests without using any tools, it answered `npm test`, and gave the command for running a single test by name.
- **`.claude/settings.json` is valid JSON** and contains 2 allow, 2 ask and 7 deny rules.

Checked on 2026-12-30 in an interactive session:

- **`/memory`** shows `CLAUDE.md` as loaded.
- **`/permissions`** shows the allow, ask and deny rules. `tests/permissions.test.js` also checks that they stay in `.claude/settings.json`.
