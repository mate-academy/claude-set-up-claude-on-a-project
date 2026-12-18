# Notes

## What's in CLAUDE.md, and what I left out

CLAUDE.md holds what Claude can't reliably work out from the code alone. That means the exact commands (dev, the full test suite, a single test, lint), and the fact that CI needs lint and tests to pass. It also has the house conventions: CommonJS, a fixed JSON error shape, and routes reaching data only through `db/store.js`. Finally there are the architecture rules that break things if they're ignored, such as the `listen()` guard in `server.js` that lets tests import the app, and the in-memory store whose state is shared between tests in one file.

I deliberately left out anything Claude can read straight from the code, such as the list of endpoints, the fields on a user, or a tour of every file. I also left out general advice like "write clean code". Those details go stale as the code changes and add length without changing how Claude behaves. Keeping the file short means the rules that matter don't get lost. Secrets and environment values are left out too; the file only says that `.env` must never be read or committed.

## Permission rules

`.claude/settings.json` sets three kinds of rule:

- **allow:** `npm test`, `npm run lint` and `node --test`. These are safe, read-only checks that Claude runs constantly, so they skip the prompt.
- **ask:** `git push` and `npm install`. Both reach outside my machine or change dependencies, so I want to confirm each one.
- **deny:** reading `.env` (through both `Read` and `cat`), `git push --force` / `-f`, and `rm -rf`.

Without the deny rules, Claude could open `.env` while debugging a config issue. Its secrets would then be in the conversation, and from there they could be pasted into logs, commits or a PR. A force-push could overwrite teammates' commits on a shared branch with no easy way back, and a mistaken `rm -rf` could wipe out uncommitted work. While setting this up I also found that the `.gitignore` on `main` lists `.env`, but indented by three spaces (`   .env`). Git treats leading spaces as part of the pattern, so the rule never matched. `git check-ignore .env` found no match, and a new `.env` showed up in `git status` as untracked. The same was true for `npm-debug.log*` and `.claude/settings.local.json`. Commit `1624eef` on this branch removes the indentation, and `git check-ignore` now matches all three. That's a reminder that the deny rule is a second layer of protection, not a replacement for a working `.gitignore`.

## Verification

- **CLAUDE.md loaded:** `/memory` shows the project CLAUDE.md as loaded, and Claude followed it during the session (for example, it committed on a branch and never read `.env`).
- **Permission rules active:** `/permissions` shows the allow, ask and deny rules from `.claude/settings.json`. That includes `Bash(cat .env:*)`, which was added during the session, so the settings file is the one being read.
