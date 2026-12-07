# Notes

## CLAUDE.md

I included a one-line project description, the commands I actually run (`npm run dev`, `npm test`, `npm run lint`, plus how to run a single test file), a short architecture section, and conventions Claude can follow without asking: CommonJS only, the `{ error }` response shape, `Number()` conversion for route params, and the `node:test` test style. The architecture section highlights the non-obvious parts: the `require.main === module` guard in `server.js` that lets tests import `app` without opening a port, and routes reaching data only through `db/store.js`.

I left out anything Claude can read straight from the code (a list of every route or file), generic advice ("write clean code"), one-off tasks, and anything sensitive. Shorter is stronger, so every line should change how Claude behaves.

## Permissions (`.claude/settings.json`)

- **allow:** `npm test`, `npm run lint` and `node --test`. They are safe, read-only in effect, and run constantly, so prompting each time is just friction.
- **ask:** `git push`, so I confirm before anything leaves my machine.
- **deny:** reading `.env`, and force pushes (`--force` and `-f`).

Without the `.env` deny rule, Claude could read real secrets (database URLs, API keys) into the conversation, where they could be logged or sent to a model provider. Without the force-push deny rule, a mistaken command could overwrite shared branch history and destroy teammates' commits. Note that the `ask` rule on `git push` does not protect against this, since I might approve it out of habit.

## Verification

Done. `/memory` shows that the project `CLAUDE.md` is loaded, and `/permissions` shows the allow, ask and deny rules from `.claude/settings.json`. Both checks passed.
