# Notes

## What I put in CLAUDE.md, and what I left out

I included a one-line description, the three commands used most often, four conventions, and a short map of the project. The conventions are written as "use X, not Y" so Claude can follow them without asking.

I left out the list of endpoints and the full lint rules, because Claude can read them in the code. I also left out setup steps, one-off tasks, and anything sensitive, such as values from `.env`.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They are safe and run often, so a prompt every time only slows the work down.
- **Ask:** `git push`, because it changes the shared repository.
- **Deny:** reading `.env`, and force-pushing.

Without the deny rules, Claude could read real secrets into a session, or a force-push could overwrite other people's commits. A line in CLAUDE.md is only guidance, so these need a real block.

## Checks

- Claude Code 2.1.314 is installed and signed in.
- `/memory` shows `CLAUDE.md` loaded: it is listed as Project instructions, checked in at `./CLAUDE.md`.
- `/permissions` shows my rules: `npm test` and `npm run lint` under Allow, `git push` under Ask, and reading `.env` and both force-push forms under Deny.
- `/context` lists this project's `CLAUDE.md` under Memory files.
- Asked "How do I run the tests here?", Claude answered `npm test` from CLAUDE.md.
- With a dummy `.env` in place, Claude's attempt to read it was denied by the settings.

## One thing I noticed

In `.gitignore`, the `.env` and `.claude/settings.local.json` lines start with spaces, so Git does not ignore those files. I did not change it because it is outside this task, but I made sure neither file is in this pull request.
