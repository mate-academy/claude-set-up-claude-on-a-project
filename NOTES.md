# Notes

## CLAUDE.md

**What's in it:** a one-line description, the three commands used most, five conventions, and a short map of the project. The conventions are the points Claude is most likely to get wrong here, such as writing `import` instead of `require`, or asserting an exact user count when tests in a file share one store.

**What's left out:** the list of endpoints, the dependencies, and the install steps, because Claude can read those from `routes/` and `package.json` when it needs them. There are no secrets and no one-off tasks. Every line is loaded into every session, so a line that only repeats the code costs more than it helps.

**One surprise:** the lines in `.gitignore` after `node_modules/` start with spaces, so git doesn't match them. `git check-ignore .env` finds nothing, which means `git add .` would stage a real `.env`. This task is limited to the Claude setup files, so `.gitignore` is unchanged and `CLAUDE.md` says to stage files by name.

## Permissions

- **Allow:** `npm test` (with any arguments) and `npm run lint`. Both are safe and run constantly. The lint rule is an exact match, so `npm run lint -- --fix`, which rewrites files, still asks.
- **Ask:** `git push`, because it changes something other people see.
- **Deny:** reading `.env`, and force-pushing with `--force`, `--force-with-lease`, or a leading `-f`.

Each command rule appears twice because Claude Code can use Bash or PowerShell on Windows, and a `Bash(...)` rule doesn't cover PowerShell.

**Without the deny rules:** Claude could read real keys from `.env` into the conversation, and from there they could end up in code or a commit. A force-push could overwrite commits on the remote that nobody else has a copy of.

**Limits:** the rules match the text of a command. `git push origin main -f` gets past the deny rules, but the ask rule still stops it for approval. `git -C . push` matches neither. The rules prevent accidents; they are not a security boundary.

## Verification

Checked:

- `claude --version` prints 2.1.358.
- `npm test` passes (4 tests) and `npm run lint` reports no problems.
- `.claude/settings.json` is valid JSON, and Claude Code finds its four allow rules when it starts in this folder.

Still to confirm in a fresh, signed-in session: `/memory` lists `CLAUDE.md`, `/permissions` lists the rules above, and "How do I run the tests here?" is answered from `CLAUDE.md`.
