# Notes

## CLAUDE.md: what's in it and what's left out

**Kept:**
- A one-line description of the project.
- The commands I run every day (`npm run dev`, `npm test`, `npm run lint`), plus how to run a single test with `node --test --test-name-pattern`. That last one isn't obvious from `package.json`.
- Conventions Claude could otherwise get wrong:
  - CommonJS rather than ES modules, because ESLint uses `sourceType: "script"`.
  - `node:test` rather than Jest.
  - The `{ "error": ... }` response shape with 400/404/201 status codes.
  - Converting `:id` to a number, because the store compares IDs with `===`.
- A short architecture section. It covers the parts you only understand by reading several files:
  - `server.js` exports `app` and only listens when run directly, which is what lets the tests import it.
  - Routes reach data only through `db/store.js`.
  - The store is shared state across tests.

**Left out:**
- A file-by-file listing. Claude can see the files itself.
- Setup steps for beginners.
- The course instructions from the README.
- Anything from `.env`.

Every line in the file should stop a mistake or save a question. Anything else uses up context in every session.

## Permission rules

- **Allow:** `npm test`, `npm run lint`, `npm run dev`. They're safe, I run them constantly, and approving each one is just noise.
- **Ask:** `git push`. Pushing publishes work, so I want to confirm each time.
- **Deny:**
  - `Read(./.env)`: without this, Claude could read real secrets into the conversation. They could end up in its replies or in commits.
  - `git push --force` / `git push -f`: these can overwrite history on the remote. You can't easily undo that.

`.env.example` stays readable on purpose. It only holds sample values and shows Claude which config the app expects.

I also fixed `.gitignore`. Every entry after `node_modules/` was indented with spaces. Git treats those spaces as part of the pattern, so `.env` wasn't actually ignored. I checked with `git check-ignore -v .env`.

## Verification

- `/memory` shows `CLAUDE.md` loaded from the project root.
- `/permissions` lists the allow, ask and deny rules above.
