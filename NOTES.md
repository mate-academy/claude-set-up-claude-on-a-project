# Notes: setting up Claude Code

## What's in CLAUDE.md, and what I left out

**In:**
- A one-line description of the project.
- The commands: `dev`, `test`, `lint`, and how to run a single test with `node --test --test-name-pattern`. I also noted that `npm test` uses Node's built-in runner, not Jest, and that ESLint uses the legacy `.eslintrc.json` config. Claude would likely guess wrong on both.
- Conventions Claude couldn't safely infer: use CommonJS (lint fails on ES modules), return errors as `{ error }` JSON, and go through `db/store.js` for all data access.
- A short architecture note. The main gotcha is that the in-memory store is shared across all tests in a run. So does the `require.main` guard that lets tests import `app` without opening a port.
- A workflow rule: never commit `.env` or `.claude/settings.local.json`.

**Left out:**
- File-by-file listings, which Claude can read from the code.
- Generic advice like "write clean code".
- Course-specific steps (one branch per level, where to open PRs, not touching the app this level). They're one-off and don't describe the project.
- Setup steps already in the README.
- Anything secret: no values from `.env`, only the rule never to commit it.

I kept the file short because it loads into every session. Every line had to pass this test: would Claude get something wrong without it?

## Permission rules

- **Allow** `npm test`, `npm run lint` and `node --test`: they run often and are safe, so prompts for them would only slow things down.
- **Ask** before `git push`, so nothing leaves my machine without my confirmation.
- **Deny** reading or editing `.env`, and `git push --force` / `-f`.

Without the `.env` deny rule, Claude could read real secrets into the conversation. They might then be sent to the model, echoed into output, or pasted into a file that gets committed. Without the force-push deny, one mistaken command could overwrite the remote branch history. A deny rule beats any allow and can't be approved by accident in the moment.

One limit: the force-push deny only matches when the flag comes right after `git push`. A command like `git push origin main --force` still hits the `git push` ask rule, so I would see it before it runs.

## A fix along the way

`/init` found that the lines in `.gitignore` had leading spaces. Because of that, `.env` and `.claude/settings.local.json` were not ignored at all. Git treats leading spaces as part of the pattern, so `   .env` never matches `.env`. With the original file, `git check-ignore -v .env .claude/settings.local.json` prints nothing and exits 1, meaning neither file is ignored. After removing the spaces, it reports both files as ignored. That's why the fix stays in.

## Checking it

- [x] `/memory` lists `CLAUDE.md` as loaded.
- [x] `/permissions` lists the allow, ask and deny rules from `.claude/settings.json`.
- [x] In a fresh session, Claude answers "How do I run the tests here?" from `CLAUDE.md`.
