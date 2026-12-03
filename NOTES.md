# Notes

## What's in CLAUDE.md, and what I left out

I kept only what Claude can't quickly work out or would likely get wrong: the commands it runs constantly (dev, test, a single test file, lint) and what CI requires; the "use X, not Y" rules (CommonJS not ESM, `node:test` + `supertest` not Jest, all data access through `db/store.js`, the JSON error shape and status codes); and a short map of how the app fits together. That map covers the `require.main` guard that lets tests import `app`, and the in-memory store that carries state from one test to the next, which is the easiest thing to trip over.

I deliberately cut things that are obvious from the code or that tooling already enforces: the full route list, the ESLint unused-variable rule (lint reports it anyway), `npm start`, and the `/init` boilerplate header. I also left out one-off course instructions (like "don't change app code"), which apply to this assignment rather than to every session, and anything sensitive. The file names `.env` but contains no values from it.

## Permission rules, and why the deny rule matters

- **allow:** `npm test`, `npm run lint`, `node --test`. They're safe, run often and only touch local files, so approving them each time is just friction.
- **ask:** `git push`. Pushing is visible to others and hard to take back, so I want to confirm each one.
- **deny:** reading or editing `.env`, and `git push --force` / `git push -f`.

Without the deny rules, Claude could read `.env` while "looking around" the project. Real secrets (a `DATABASE_URL` with a password, say) would then land in the conversation and could be repeated in output or commits. A force-push could overwrite shared history on the remote and lose other people's commits. Deny rules win over allow and ask rules, so these stay blocked even if a broader rule is added later.

One limitation: these are prefix matches, so `git push origin main --force` (flag at the end) isn't caught by the deny rule. It still falls under the `git push` ask rule, so it needs my confirmation.

## Verification

Done in a fresh session (not in the session that wrote these files):

- `/memory`: CLAUDE.md shows as loaded — _TODO: confirm_
- `/permissions`: allow / ask / deny rules listed — _TODO: confirm_
- Asked "How do I run the tests here?" and got the answer from CLAUDE.md — _TODO: confirm_
