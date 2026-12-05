# NOTES

## What I put in CLAUDE.md, and what I left out

**In:** a one-line description, the three commands I run (`dev`, `test`, `lint`, noting that CI runs lint + test), five conventions, and a short architecture section. I picked conventions Claude would get wrong if it guessed from habit: CommonJS instead of `import`, `node:test` instead of Jest, data only through `db/store.js`, one error format (`{ error }` + status code), and no new packages without asking. In the architecture section I explained *why* `server.js` only calls `listen()` when run directly, because that one detail is what lets the tests work.

**Left out:** a file-by-file tour and descriptions of each endpoint (Claude can read the code in seconds, and a copy goes stale), the npm deprecation warnings from install (one-off noise), and any real config values or secrets. The file only says that `.env` exists and must not be read. I wrote it by hand after reading the code instead of keeping an `/init` draft, so every line answers "would Claude make a mistake without this?"

## Permission rules

- **allow:** `npm test`, `npm run lint`, `git status`, `git diff`. These are safe, read-only or local checks that I want Claude to run constantly without stopping to ask me.
- **ask:** `git push` (anything that leaves my machine needs my eyes), `npm install` (adding dependencies changes the project for everyone).
- **deny:** reading `.env` / `.env.local`, `git push --force` / `-f`, `git reset --hard`, `rm -rf`.

Without the deny rules, Claude could read `.env` while debugging config and put a real secret into the chat, a log, or a commit. A force-push could overwrite teammates' work on the remote, and `reset --hard` or `rm -rf` could wipe uncommitted work with no undo. I didn't deny `.env.example` on purpose: it is harmless sample config and helps Claude understand the setup.

## Verification

Checked in a fresh Claude Code session in the VS Code terminal:
- `claude --version` → 2.1.215 (Claude Code), installed and signed in
- `/memory` → the project `CLAUDE.md` shows as loaded
- `/permissions` → my allow, ask and deny rules are listed
- "How do I run the tests here?" → Claude answered `npm test` from `CLAUDE.md` without me explaining
