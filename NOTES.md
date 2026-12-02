# NOTES

## What I put in CLAUDE.md and what I left out
I added a short project description, the main commands (`npm run dev`, `npm test`, `npm run lint`), a few coding rules from the project (like using CommonJS and accessing data only through `db/store.js`), and a quick overview of how the project is organized. I left out things Claude can see in the code anyway, one-time notes, and anything private like `.env` values. Keeping the file short makes it easier for Claude to follow.

## Permission rules and why the deny rule matters
I allowed `npm test` and `npm run lint` because they are safe and I run them often, so confirming them every time would just slow me down. I set `git push` to "ask" because pushing affects the shared repository and I want to approve it each time. I denied reading `.env` and `git push --force`. Without the deny rules, Claude could read secrets like API keys or passwords from `.env` and expose them in the conversation or logs, or force-push and overwrite the remote history, deleting other people's commits.

## Verification
In a fresh session, `/memory` showed my project `CLAUDE.md` as loaded, and `/permissions` listed my allow, ask and deny rules. When I asked "How do I run the tests here?", Claude answered `npm test` straight from `CLAUDE.md` without me explaining anything.