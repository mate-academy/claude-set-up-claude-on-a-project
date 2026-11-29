# Notes

## What is in CLAUDE.md, and what is left out

**Included:** a short project description, the commands for running, testing (including a single file or test) and linting, the architecture (`server.js`, one router per resource in `routes/`, data access through `db/store.js`, tests), and the coding conventions. These need several files to piece together, or are rules Claude should follow without asking.

**Left out:**

- The default description line at the top, which I removed because it says nothing about this project.
- The course tasks, definition of done and submission steps from the README. They are one-off instructions.
- Secrets, `.env` values and pasted long documents. The file is committed and shared.
- Generic advice and a file-by-file listing. Claude can find these without help, and extra lines dilute the useful ones.

## Permission rules (`.claude/settings.json`)

| Type | Rule | Purpose |
| --- | --- | --- |
| allow | `Bash(npm test:*)` | Tests are safe and run often, so they need no prompt. |
| ask | `Bash(git push:*)` | Pushing affects the remote, so I confirm it. |
| deny | `Read(./.env)` | Keeps real secrets out of Claude's context. |
| deny | `Bash(git push --force:*)` | Blocks overwriting remote history. |

No rule covers `git commit`, so Claude can still commit, subject to the default permission behaviour.

**Risk without the deny rules:** Claude could read `.env`, which would put secrets into the conversation and could copy them into output or committed files. A force push could overwrite remote history and lose other people's commits.

**Limits:** `Read(./.env)` covers only the root `.env` and does not stop a script run through Bash from opening it. The force-push rule matches commands that start with `git push --force`, so `git push -f` or `git push origin main --force` get the `ask` prompt instead of being blocked.

## Verification

- `/memory`: showed the project `CLAUDE.md` and opened it (`Opened ./CLAUDE.md`).
- `/permissions`: not yet confirmed.
