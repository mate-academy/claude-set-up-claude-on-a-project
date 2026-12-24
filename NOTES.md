# Notes

## CLAUDE.md

**What I put in:** a short project description, the commands for running, testing and linting (including how to run a single test), three conventions, and a brief architecture section. The conventions come from patterns already in the code: CommonJS modules, Node's built-in test runner, and errors returned as `{ error: "message" }`. The architecture section covers things that are easy to miss, such as the guard in `server.js` that lets tests import the app without opening a port, and the fact that nothing loads `.env` automatically.

**What I left out:** a full file listing, the list of endpoints, general advice such as "write clean code", and the course instructions. Claude can find the first two by reading the code, and the rest would add length without changing what it does. There are no secrets in the file.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They are safe and run often, so a prompt each time would only slow things down.
- **Ask:** `git push`, because it publishes work and I want to confirm it each time.
- **Deny:** reading `.env`, and force-pushing with `--force` or `-f`.

The command rules are listed for both Bash and PowerShell because Claude has a separate tool for each on Windows.

**Without the deny rules:** Claude could read real secrets from `.env` into the conversation, where they might be repeated in output or code. A force-push could overwrite commits on the remote, including other people's work. The rules match command text, so they guard against accidents and are not complete protection.

## Extra change: .gitignore

Every pattern after `node_modules/` was indented, so git did not match it, and `.env` and `.claude/settings.local.json` could have been committed. I removed the leading spaces and confirmed the fix with `git check-ignore`.

## Verification

TODO: in a fresh session, run `/memory` and `/permissions`, then replace this line with what they showed.
