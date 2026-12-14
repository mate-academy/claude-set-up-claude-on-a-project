# Notes

## CLAUDE.md: what's in it and what's left out

I put in the things Claude can't quickly work out from the code alone: the commands it needs (`npm run dev`, `npm test`, `npm run lint`, `npm install`, and how to run a single test file with `node --test <file>`), the project's conventions (CommonJS, one router per resource in `routes/`, routes never touching data directly, the `{ error: "<message>" }` error format), and a short map of the architecture (`server.js` as the entry point, `db/store.js` as an in-memory store, tests using `node:test` + `supertest` without a running server). The detail that `server.js` only calls `app.listen` when run directly is in there on purpose, because breaking it would break the tests.

I deliberately left out anything Claude can read from the repo itself, like the full file list or dependency versions from `package.json`, because duplicating them only adds noise and goes stale. I also left out secrets and `.env` values (they should never be in a committed file) and my personal preferences, which belong in my user-level `~/.claude/CLAUDE.md`, not in the shared project file.

## Permission rules

**Allow:** running tests and the linter, read-only git commands (`status`, `diff`, `log`, `branch`), and edits in `tests/` and `routes/`. These are the actions Claude repeats constantly, so confirming each one would just slow me down.

**Ask:** starting the server (`npm start` / `npm run dev` never exit and would hang the session), installing or removing packages, git commands that change history (`add`, `commit`, `push`, `checkout`, `reset`, `rebase`), edits to `server.js`, `db/`, `package.json`, `.eslintrc.json` and `.github/`, and web fetches. I want to see these before they happen.

**Deny:** reading `.env` files (also through `cat`), `git push --force`, `rm -rf`, `npm publish`, and `curl`/`wget`. I deny specific `.env` files rather than `.env.*`, so Claude can still read `.env.example`.

Without the deny rules, Claude could read `.env` and pull real secrets (API keys, database passwords) into the conversation, and from there they could end up in logs, commits, or be sent somewhere by a network command. A force-push could overwrite commits on a shared branch and lose other people's work. Deny rules always win over allow rules and auto mode, so they're the safety net for mistakes I wouldn't catch in time. They match command text, so I'd still back them up with branch protection on GitHub and by keeping real secrets out of the project folder.
