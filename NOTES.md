# Notes

## What's in my CLAUDE.md, and what I left out

I kept four short sections: a one-line description, the three commands I actually run (`npm run dev`, `npm test`, `npm run lint`), four conventions, and a short architecture map. Each convention is a "use X, not Y" rule taken from the real code, so Claude can follow it without asking: CommonJS instead of ES modules (ESLint is set to reject `import`), data access only through `db/store.js`, tests with `node:test` + `supertest` instead of Jest, and JSON `{ "error": ... }` responses with the right status code. I also noted that CI runs lint and tests, because that's why both have to pass.

I deliberately left out the list of endpoints and how each route works, because Claude can read that straight from the code and it would go stale. I left out setup steps and the course instructions, because they're one-off and not useful in every session. I didn't include anything from `.env.example` or any config values, so nothing sensitive ends up in a file that's loaded every time.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They're safe, read-only checks I run constantly, so approving them every time would just be noise.
- **Ask:** `git push`. Pushing publishes my work, so I want to confirm each one.
- **Deny:** reading or editing `.env` (including `cat .env`), and `git push --force` / `git push -f`.

Without the deny rules, Claude could read `.env` while debugging and pull real secrets (like a database password) into the conversation. It could also force-push and overwrite commits on the remote that can't easily be recovered. Deny always wins over ask, so a force-push is blocked even though it also matches `git push`. These rules match on how a command starts, so they're a safety net, not a guarantee: `git push origin --force` wouldn't match.

While setting this up I also found that the `.gitignore` lines for `.env` and `.claude/settings.local.json` started with spaces, so Git wasn't ignoring those files at all. I fixed that so secrets and personal settings can't be committed by accident.

## Verification

- `/memory` in a fresh session in the project folder: `CLAUDE.md` is listed as loaded project memory.
- `/permissions`: the allow (`npm test`, `npm run lint`), ask (`git push`) and deny (`.env`, force-push) rules from `.claude/settings.json` are all listed.
- Asked a fresh session "How do I run the tests here?" without any other context. It answered "Run `npm test`, which uses Node's built-in test runner (`node --test`)" and said it got this from the Commands section of `CLAUDE.md`.
- Claude Code ignores the `allow` rules in `.claude/settings.json` until the folder has been trusted. The first non-interactive run warned "Ignoring 2 permissions.allow entries", so the trust prompt has to be accepted in an interactive session before the allow rules take effect.
