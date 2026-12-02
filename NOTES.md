# Notes

## Kept in CLAUDE.md, and why
- **Commands** (dev, test, single test, lint, CI): Claude can't guess that tests use Node's built-in runner or that CI runs lint + test.
- **Architecture** (`server.js` exports `app`, routers → `db/store.js`, in-memory state): needs several files to infer, and explains why tests import `app` and share state.
- **Conventions** (`require` not `import`, `node:test` not Jest, store not direct data, router per resource, `{ error }` JSON shape, `Number(id)`, status codes): the rules Claude would otherwise break or ask about.

## Removed from CLAUDE.md, and why
- The "small app" description: the app will grow, so it would go stale.
- The README-task paragraph about `settings.json`/`NOTES.md`: course admin, not guidance for working in the code.
- Shortened descriptions: anything readable straight from the code.

## Permission rules (`.claude/settings.json`)
- **allow** `Bash(npm test:*)`: tests are safe and run constantly, so no prompt.
- **ask** `Bash(git push:*)`: pushing is outward-facing, so I confirm each time.
- **deny** `Read(./.env)`: Claude can never read the real secrets file.
- **deny** `Bash(git push --force:*)`: no force-pushes.

## Risk the deny rules prevent
- `.env` holds real secrets (e.g. `DATABASE_URL` with a password). Reading it would put them into the conversation/context sent to the model and possibly into logs or commits. `.env.example` stays readable.
- Force-push can overwrite remote history and destroy teammates' commits.

## Verification
Running 
    /memory 
shows 
  ❯ Project instructions   Checked in at ./CLAUDE.md
then
    Opened ./CLAUDE.md

Running:
/permissions
Allow:   Bash(npm test:*)
Ask: Bash(git push:*)
Deny:   Bash(git push --force:*)
        Read(./.env)
        

