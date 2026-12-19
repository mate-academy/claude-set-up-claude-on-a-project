# Notes

## What is in CLAUDE.md, and what is left out

`CLAUDE.md` contains a one-line project description, the commands used most often, five conventions, and a short architecture note. The conventions are patterns the code already follows and that Claude could easily get wrong: CommonJS instead of ES modules, data access only through `db/store.js`, and `node:test` with `supertest` instead of Jest.

I left out endpoint details, the dependency list, and setup instructions, because Claude can read them in the code, `package.json`, and `README.md`. I also left out secrets, one-off tasks, and personal preferences: the file is shared and is loaded in every session, so each line has to be useful every time.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They are run often and do not change the code.
- **Ask:** `git push`, because it publishes work outside my machine.
- **Deny:** reading `.env` and force-pushing.

The command rules are listed for both `Bash` and `PowerShell`, because on Windows Claude Code can use either tool, and a `Bash` rule does not cover `PowerShell`.

Without the deny rules, Claude could read real secrets from `.env` into the conversation, or a force-push could overwrite the remote history and delete other people's commits. Command rules match text patterns, so they are a safety net and do not replace branch protection.

## Verification

- `claude --version` returns 2.1.353.
- In a fresh session, Claude listed this `CLAUDE.md` as loaded and answered "How do I run the tests here?" from it.
- `/memory` shows the project `CLAUDE.md` as loaded.
- `/permissions` shows the rules: `npm test` and `npm run lint` under Allow, `git push` under Ask, and reading `.env` and force-pushing under Deny.
- In fresh sessions, reading a dummy `.env` and running `git push --force --dry-run` were both denied.
- `npm test` passes (4 of 4) and `npm run lint` reports no problems.

## Known issue

The `.env` and `.claude/settings.local.json` patterns in `.gitignore` are indented, so Git does not ignore these files (checked with `git check-ignore`). I did not change `.gitignore` because it is outside the scope of this task. Until it is fixed, stage files by name instead of using `git add .`.
