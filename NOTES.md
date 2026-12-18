# Notes

## CLAUDE.md choices

I kept `CLAUDE.md` focused on the four core sections: a one-line project description, essential commands, concrete coding conventions, and a brief architecture overview. The most useful rules included are using CommonJS instead of ES modules, running `node:test` with `supertest` against the exported `app`, accessing data strictly through `db/store.js`, and following the existing JSON error format and status codes. I deliberately left out obvious boilerplate, full copies of files, one-off setup instructions, and any sensitive values to keep the context lean and high-signal.

## Permission rules

In `.claude/settings.json`, I added:
- **Allow:** `Bash(npm test:*)` and `Bash(npm run lint:*)` so Claude can run safe verification checks without interrupting for confirmation.
- **Ask:** `Bash(git push:*)` so I always review and approve changes before anything leaves my machine.
- **Deny:** `Read(./.env)` and `Bash(git push --force:*)`.

Without the `deny` rules, Claude could accidentally read `.env` and expose local secrets or API keys into the model context, or run a force-push that overwrites shared branch history and breaks collaborators' work.

## Verification

- `/memory` confirms that `CLAUDE.md` is loaded in a fresh session.
- `/permissions` confirms that the `allow`, `ask`, and `deny` rules from `.claude/settings.json` are active.