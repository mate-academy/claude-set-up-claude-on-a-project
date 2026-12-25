# NOTES

## CLAUDE.md
- **Put in:** project summary, run/test/lint commands, architecture (server.js, routes/, db/store.js, tests/), conventions (error format, ESLint, env config).
- **Left out:** secrets (they stay in `.env`), long pasted docs, one-off tasks. Shorter keeps it sharp.

## Checks
- **/memory:** ran it and saw CLAUDE.md listed as loaded.
- **/permissions:** ran it; it shows the allow rule `Bash(npm test:*)`, the ask rule `Bash(git push:*)`, and the deny rules `Read(./.env)` and `Bash(git push --force:*)`.
- **Shared file:** the rules are in `.claude/settings.json`, committed as the shared permissions file.

## Permission rules
- **Allow:** `npm test` runs without asking.
- **Ask:** `git push` always confirms.
- **Deny:** reading `.env`, and force-pushing.
- **Without the deny rules:** Claude could read `.env` secrets into the conversation, and a force push would only prompt, so it could be approved by mistake and rewrite shared history.
