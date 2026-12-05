# Notes: Claude Code setup

## What's in CLAUDE.md, and what I left out

`CLAUDE.md` covers what Claude can't quickly work out from the code: how to run the tests, including a single test with Node's built-in runner, a few "do X, not Y" conventions (CommonJS, data access only through `db/store.js`, error format, test pattern), and a short architecture note, including the trap that the in-memory store is shared across tests. I left out a file listing, an endpoint list and generic advice, because Claude can see the code itself and filler dilutes the rules that matter. I also left out secrets, because the file is committed, and one-off task notes such as "don't change the app code", because they go stale in later sessions.

## Permission rules

Tests, lint and read-only git commands are allowed, so routine checks don't need approval. Commits, pushes and `npm install` ask first, because they change shared history or pull in outside code. Reading or editing `.env`, force-pushes, `git reset --hard` and `rm -rf` are denied. Without the deny rules, Claude could read `.env` while debugging and put secrets into the conversation. It could also overwrite remote commits or discard uncommitted work, which can be hard or impossible to recover. The deny rules only match how a command starts, so they're a guardrail rather than a guarantee.

## Verification

`/memory` shows `CLAUDE.md` as loaded, and `/permissions` lists the allow, ask and deny rules.
