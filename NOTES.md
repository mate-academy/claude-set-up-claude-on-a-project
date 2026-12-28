# Notes

## What is in CLAUDE.md, and what I left out

I kept the commands used most often, the conventions Claude could easily get wrong (CommonJS, `node:test` instead of Jest, data access only through `db/store.js`), and a short map of the project. I also noted that `.env` is not loaded automatically, because `.env.example` suggests otherwise.

I left out the list of endpoints, the dependencies and the code style details, because Claude can read them in the code, `package.json` and `.eslintrc.json`. I also left out secrets and one-off tasks: the file is shared through git and loaded in every session, so each line should stay useful.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They are safe and run often, so confirming them each time only slows work down.
- **Ask:** `git push`, because it changes the shared remote and I want to check it first.
- **Deny:** reading `.env` and force-pushing.

Without the deny rules, Claude could read real secrets from `.env` into the conversation, or a force-push could overwrite commits on the remote. The force-push rule has several patterns because the flag can come right after `git push` or at the end of the command.
