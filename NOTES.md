# Notes: setting up Claude Code

## What's in CLAUDE.md, and what I left out

**In:**
- A one-line description of the project.
- The commands: `dev`, `test`, `lint`, and how to run a single test with `node --test --test-name-pattern`. I also noted that `npm test` uses Node's built-in runner, not Jest, and that ESLint uses the legacy `.eslintrc.json` config. Claude would likely guess wrong on both.
- Conventions Claude couldn't safely infer: use CommonJS (lint fails on ES modules), return errors as `{ error }` JSON, and go through `db/store.js` for all data access.
- A short architecture note. The main gotchas are that the in-memory store is shared across all tests in a run, and that the `require.main` guard lets tests import `app` without opening a port.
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
- **Deny** reading or editing `.env`, and any force push: `--force`, `--force-with-lease`, `--force-if-includes`, `-f`, or a `+` refspec such as `+main`.

Without the `.env` deny rule, Claude could read real secrets into the conversation. They might then be sent to the model, echoed into output, or pasted into a file that gets committed. Without the force-push deny, one mistaken command could overwrite the remote branch history. A deny rule beats any allow and can't be approved by accident in the moment.

The force-push rules match the flag wherever it appears after `git push`. That covers `git push --force origin main`, `git push origin main --force`, a bare `git push -f`, and a `+` refspec in any position (`git push +main`, `git push origin +main`). A `*` in a rule matches any text, so `git push * --force*` also catches `--force-with-lease`. The `-f` rules need a space on both sides of the flag, so options like `--follow-tags` aren't blocked by mistake.

Limits: the rules only match the command text as written. A combined short flag (`-uf`) or another way of calling git (`git -C . push --force`, `sh -c '...'`) gets past them, and `git -C . push` also skips the `git push` ask rule. The deny rules guard against mistakes, not against a determined bypass. Branch protection on the remote is the real safeguard.

## Checking it

- [x] `/memory` lists `CLAUDE.md` as loaded.
- [x] `/permissions` lists the allow, ask and deny rules from `.claude/settings.json`.
- [x] In a fresh session, Claude answers "How do I run the tests here?" from `CLAUDE.md`.
