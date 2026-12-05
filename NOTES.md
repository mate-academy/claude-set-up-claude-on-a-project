# Notes: Claude Code setup

## What's in CLAUDE.md, and what I left out

`CLAUDE.md` has the four parts the project asks for: a one-line description, the commands, conventions and a short architecture note. I wrote down what Claude can't work out quickly from the code, or would otherwise have to ask about:

- **Commands:** the commands go beyond `dev`, `test` and `lint` to show how to run a single test file or tests matching a name. That isn't obvious, because the project uses Node's built-in `node --test` runner, not Jest. The file also notes that CI runs lint and tests on every push.
- **Conventions:** these are concrete "do X, not Y" rules: CommonJS rather than ES modules, routes access data only through `db/store.js`, a single error format (`{ error }` with 400/404) and a single test pattern (`supertest` against the exported `app`).
- **Architecture:** the notes cover why `server.js` only calls `listen()` when run directly, the one-router-per-resource layout, and one trap. The in-memory store keeps its data at module level, so tests in the same file share it.

I left out several things on purpose:

- **No file-by-file listing.** Claude can see the tree itself.
- **No list of every endpoint.** The route files are short and already commented.
- **No generic advice.** Lines like "write clean code" or "add tests" don't change behaviour and dilute the rules that do.
- **No secrets or real config values.** `CLAUDE.md` is committed and loaded into every session.
- **No one-off task notes.** They go stale and would mislead later sessions. The single exception is the line saying not to change the app code. That holds for this whole project, not one session.

Shorter matters here because every line is read on every session. A rule buried in filler is more likely to be missed.

## Permission rules

`.claude/settings.json` is committed so everyone working on the repo gets the same rules:

- **allow:** `npm test`, `npm run lint`, `node --test`, `git status`, `git diff` and `git log`. They're safe, read-only or run locally, and used constantly, so approving them every time would just be noise.
- **ask:** `git commit`, `git push` and `npm install`. They change shared history or pull in outside code, so I want to see each one before it runs.
- **deny:**
  - Reading or editing `.env` and `.env.local`.
  - `git push --force` (including `-f` and `--force-with-lease`).
  - `git reset --hard`.
  - `rm -rf`.

  `.env.example` stays readable on purpose: it documents the config and holds no secrets.

**Without the deny rules:**

- **Leaked secrets:** Claude could read `.env` while trying to debug a config problem. Its contents would then sit in the conversation, could be sent to the model provider, and could end up quoted in output or a commit.
- **Lost work:** a force-push could overwrite commits on the remote, and `git reset --hard` or `rm -rf` could throw away work that was never committed. None of these can be undone.

Deny overrides allow and ask, so these stay blocked even though the ask rule covers `git push`. Deny rules for shell commands only match the start of the command, though. `rm -rf` is blocked, but `rm -fr` would get through. The deny list is a guardrail, not a sandbox.

## Verification

- `/memory` in a fresh session shows `CLAUDE.md` as loaded.
- `/permissions` lists the allow, ask and deny rules above.
- Asked "How do I run the tests here?", Claude answered from `CLAUDE.md` without extra explanation.
