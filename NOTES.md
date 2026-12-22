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

## Verification

- `/memory` shows `CLAUDE.md` loaded from the project root.
- `/permissions` lists the allow, ask and deny rules above.
