# Notes

## CLAUDE.md

I kept what Claude would otherwise have to guess or could easily get wrong: the everyday commands (including how to run one test), the rules to follow (CommonJS, `node:test` rather than Jest, JSON errors, data access through `db/store.js`), and a short map of the project. I also included two traps: `.env` is not loaded automatically, and the in-memory store is shared by all tests in a file.

I left out the list of endpoints, the dependencies and the full folder listing, because Claude can read those from the code and a copy would go out of date. I also left out one-off tasks and anything secret, because the file is committed and loaded in every session.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They are safe and run often, so approving them each time adds nothing.
- **Ask:** `git push`, because it changes something other people can see.
- **Deny:** reading `.env`, and force-pushing. The force-push rules cover `--force` and `-f`, whether the flag comes first or later in the command.

Without the deny rules, Claude could read real secrets into the conversation, or a force-push could overwrite commits on the remote. The rules match command patterns, so they are a safety net and not a complete barrier: for example, `git push origin +main` also forces a push and only hits the ask rule.

## Verification

I checked the setup in Claude Code: `/memory` shows `CLAUDE.md` as loaded, and `/permissions` shows my permission rules.
