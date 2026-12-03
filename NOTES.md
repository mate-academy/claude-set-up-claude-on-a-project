# Notes on setting up Claude on this project

## 1. CLAUDE.md: what is in it and what is not

CLAUDE.md holds what Claude cannot guess from the code: the three commands (`npm run dev`, `npm test`, `npm run lint`), the conventions that lint or tests would otherwise catch late (`require`/`module.exports` only, `node:test` with `supertest`, errors as `res.status(<code>).json({ error })`, the `require.main === module` guard in `server.js`), and a short architecture map (routes per resource, all data access through `db/store.js`).

I deliberately left out things the code already shows (file listings, what Express is, how individual routes work), one-off notes (a bug I fixed once, a task I'm doing today), and anything secret (keys, tokens, `.env` values). The file loads into every session, so each extra line costs context every time and dilutes the rules that matter. Shorter is stronger.

## 2. Permission rules

- **Allow `npm test` and `npm run lint`.** They are safe, read-only in effect, and run constantly, so prompting each time is just noise.
- **Ask before `git push`.** A push is outward-facing and hard to undo, so I want to confirm each one.
- **Deny reading `.env`.** Without this rule, Claude could read the file and its secrets (API keys, database credentials) would land in the conversation, where they can be logged, cached, or pasted somewhere unintended.
- **Deny force-push.** Without this rule, a force-push could overwrite the remote history and erase other people's commits, which can be very hard to recover.

## 3. Verification

In a fresh session, `/memory` showed CLAUDE.md loaded, `/permissions` showed my rules, and Claude answered "How do I run the tests here?" with `npm test` straight from CLAUDE.md.
