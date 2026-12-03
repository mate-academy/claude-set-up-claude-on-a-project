# Notes

## What did you put in your CLAUDE.md, and what did you deliberately leave out, and why?

I put in a one-line description, the commands I actually use (dev, test, lint, and how to run a single test), a few lines on how the project is laid out, and conventions taken from the code: CommonJS, `node:test`, routes only go through `db/store.js`, errors as `{ error }`.

I left out the file list, the endpoint details and general "write good code" advice. Claude can see all of that in the code, and it would only make the file longer. There are no secrets in it either.

## Which permission rules did you add, and what could go wrong without your deny rule?

- Allow `npm test`, so Claude can run the tests without asking every time.
- Ask before `git push`, because I want to check what goes to the remote.
- Deny reading `.env` and deny `git push --force`.

Without the deny rules, Claude could read my secrets from `.env` and show them in the chat or put them in a commit. It could also force-push and overwrite commits on the remote, which is hard to undo.

## Verification

- `/memory` in a fresh session lists `CLAUDE.md` as loaded.
- `/permissions` shows the allow, ask and deny rules above.
- Asked "How do I run the tests here?", Claude answered from `CLAUDE.md`.
