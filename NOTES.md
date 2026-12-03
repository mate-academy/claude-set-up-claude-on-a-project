# NOTES

## What's in `CLAUDE.md`, and what I left out

I kept `CLAUDE.md` to four parts: a one-line description, **Commands**, **Architecture** and **Conventions**. Commands include the exact forms for running one test file and filtering by test name, plus a note that CI runs lint and then tests. That way Claude checks its work the same way CI does. The Architecture section covers things you can't see from a single file. `server.js` only calls `listen()` when run directly, so tests can import `app`. Router paths are relative to their mount point. The in-memory store is shared across tests in the same process. Each convention is a concrete "do X, not Y" rule Claude can follow without asking: CommonJS not ESM, data only through `db/store.js`, the `{ "error": ... }` shape with 400/404/201 status codes, `Number(req.params.id)` before lookup, and the test stack.

I left out anything Claude can read straight from the code, such as the full list of endpoints, the dependency list from `package.json`, and the field names in the user model. I also left out the README's setup and submission steps, because they're one-time tasks rather than rules for every session. I didn't include anything from `.env`, only a rule never to read or commit it. Every line in `CLAUDE.md` is loaded into each session, so a short file keeps the rules that matter easy to see.

## Permission rules

- **Allow**: `npm test`, `node --test`, and `npm run lint`. These are safe, read-only checks I run all the time, so Claude can verify its changes without asking each time.
- **Ask**: `git push` and `npm install`. Both reach outside the machine (the remote repo, the npm registry), so I want to approve them each time.
- **Deny**: reading `.env` (both `Read(./.env)` and `cat .env`), `git push --force` / `-f`, `git reset --hard`, and `rm -rf`.

Without the deny rules, Claude could read `.env` while debugging config and copy real secrets into the conversation, a commit, or a log. A force-push could overwrite commits on the remote that other people depend on, and `git reset --hard` or `rm -rf` could wipe uncommitted work with no undo. The deny rules block these actions outright, even if I approve a prompt by mistake or a broad allow rule would otherwise cover them.

## Verification

- `/memory` shows the project `CLAUDE.md` as loaded.
- `/permissions` lists the allow / ask / deny rules from `.claude/settings.json`.
- When I asked "How do I run the tests here?" in a new session, Claude answered with `npm test` and the single-file/name-filter forms taken from `CLAUDE.md`.
