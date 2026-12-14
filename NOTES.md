# Setup notes

## CLAUDE.md

I included a one-line description of the Express API, the commands to install, run, lint and test it (including one test file or one test by name), a short architecture note, and conventions for CommonJS, data access, error responses and tests. These are things Claude would otherwise have to work out from several files, or could get wrong, such as writing `import` or using Jest.

I left out anything obvious from the code, the course tasks in `README.md` (they are one-off instructions) and anything sensitive, so the file stays short and useful in later sessions.

## Permissions

- **Allow:** `npm test` and `npm run lint`. I run them often.
- **Ask:** `git push`, so publishing changes needs my confirmation.
- **Deny:** reading `.env`, `git push --force` and `git push -f`.

Without the deny rules, Claude could read real secrets from `.env` into a session, or a force-push could overwrite commits on the remote and lose other people's work.

The shell rules are written for both Bash and PowerShell, because I work on Windows and a `Bash(...)` rule does not cover PowerShell commands.

One limit: the force-push rules only match commands that start with `git push --force` or `git push -f`. With the flag later in the command, such as `git push origin main --force`, it only reaches the ask rule, so I still read push prompts before approving them.

## Verification

A fresh Claude Code session showed `CLAUDE.md` loaded in `/memory`, and `/permissions` showed the configured rules.
