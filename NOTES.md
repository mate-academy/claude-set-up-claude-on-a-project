# Notes

## CLAUDE.md
I included a short project description, the core commands (`npm run dev`, `npm test`, `npm run lint`), clear conventions (`db/store.js` for data access and one route file per resource), and the basic folder architecture (`server.js`, `routes/`, `db/store.js`). I intentionally excluded obvious code details, long documentation, secrets, and one-off tasks to keep context concise and avoid unnecessary token usage.

## Permissions and Rules
I added `allow` for `Bash(npm test:*)`, `ask` for `Bash(git push:*)`, and `deny` for `Read(./.env)` and `Bash(git push --force:*)` in `.claude/settings.json`, verifying the setup via `/memory` and `/permissions`. Without the `deny` rules, secrets from `.env` could be read unintentionally, and a force push could overwrite remote branch history.
