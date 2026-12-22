# Notes

## CLAUDE.md: what's in it and what's left out

**Kept:**
- A one-line description of the project.
- The commands for running and checking the app: `npm run dev` and `npm run lint`.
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
- The course instructions from the README, and any rule that only applies to this course task. CLAUDE.md should hold guidance that stays true for anyone working on the API.
- Test-specific commands. The test setup is covered by the conventions (`node:test`, shared store state).
- Anything from `.env`.

Every line in the file should stop a mistake or save a question. Anything else uses up context in every session.

## Permissions (`.claude/settings.json`)

**Allow** (run without a prompt; local, read-only or easy to stop):
- `Bash(npm test:*)`
- `Bash(npm run lint:*)`
- `Bash(npm run dev:*)`

**Ask** (prompt every time):
- `Bash(git push:*)`: a push publishes work to the shared remote, so I want to approve each one.

**Deny** (blocked even if I approve by accident):
- `Read(./.env)`: `.env` holds real secrets such as API keys and database passwords. If Claude reads it, those values enter the conversation context. From there they can be sent to the model provider, written to transcripts and logs, or pasted into code, commits or command output. `.env.example` documents the variable names, so Claude never needs the real values.
- `Bash(git push --force:*)` and `Bash(git push -f:*)`: a force push overwrites the remote branch's history. Teammates' commits that aren't in the local branch are deleted from the remote. Anyone who already pulled ends up with diverged history, and a protected or shared branch like `main` can lose work that is hard to recover. Ordinary pushes are still possible through the `ask` rule.

`ask` covers normal pushes, so the deny rules only have to block the destructive variants.

## Verification

- `/memory` shows `CLAUDE.md` loaded from the project root.
- `/permissions` lists the allow, ask and deny rules above.
