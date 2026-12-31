# Notes

## CLAUDE.md

**What I put in:** the everyday commands, four conventions, and a short map of the project. The conventions cover places where Claude could plausibly guess wrong, such as using ES modules, reaching for Jest, or keeping data in a route file instead of `db/store.js`.

**What I left out:** a list of endpoints and user fields, because Claude can read those in the code and the list would go out of date. I also left out style rules that ESLint already checks, setup steps that are in the README, and anything from `.env`. The file loads in every session, so I kept it short.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They are safe and run often, so approving them each time only slows things down.
- **Ask:** `git push`, because it makes work visible to other people.
- **Deny:** reading `.env`, and force-pushing.

The command rules are listed for both Bash and PowerShell because Claude Code can use either on Windows.

**Without the deny rules:** Claude could read real secrets from `.env` into the conversation, or overwrite commits on the remote with a force-push.

**Force-push coverage:** `git push` is denied with `--force` or `-f` in any position, with the combined `-uf` or `-fu` flags, or with a `+` refspec such as `git push origin +main`. The rules also block `--force-with-lease` and any branch name containing `+`.

**Known limit:** the rules match command text starting with `git push`, so a form like `git -C . push --force` is not covered. Branch protection on GitHub is the stronger safeguard.

## Verification

- `/memory` and `/permissions` showed the expected setup.
- Harmless dry-run force-pushes were denied: `--force` in PowerShell, `+main` in Bash and PowerShell, and `-uf` in Bash. A normal dry-run push was still allowed.
- Claude answered "How do I run the tests here?" correctly.
