# Notes

## 1. What is in CLAUDE.md, and what is left out

CLAUDE.md has four parts: a one-line description, the commands I use often (`npm run dev`, `npm test`, `npm run lint`), four conventions, and a short architecture map. The conventions are `require`/`module.exports` instead of ESM, going through `db/store.js` instead of touching data directly, `{ error: "<message>" }` JSON for 400/404 responses, and `node:test` + `supertest(app)` for tests. These came straight from reading the actual code, not from general Express knowledge.

I kept it to those four sections and didn't add anything beyond what the assignment asked for. Claude can already read the route files and the tests directly, so I didn't see a reason to also write out a separate description of each one.

## 2. Permission rules

Rules are in `.claude/settings.json`, which is committed so the whole team shares them:

- **allow:** `Bash(npm test:*)`. Running the tests is safe and something I'd do often, so there's no reason to be asked every time.
- **ask:** `Bash(git push:*)`. I want a chance to confirm before anything gets pushed.
- **deny:** `Read(./.env)` and `Bash(git push --force:*)`. These are blocked outright, not just asked about.

Without the deny rule on `.env`, Claude could read the file and see whatever secrets are in it. Without the deny rule on force-push, a force push could overwrite the remote branch and wipe out teammates' commits. I made these `deny` instead of `ask` because an `ask` rule can be approved without really thinking about it — a `deny` rule can't be gotten around by accident.

## Verification

I checked that `/memory` shows CLAUDE.md loaded and that `/permissions` lists the rules above.
