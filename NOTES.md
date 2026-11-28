# NOTES

## CLAUDE.md
I started from `/init` and trimmed it. I kept a one-line description, the commands I actually run
(`npm run dev`, `npm test`, a single-test pattern, `npm run lint`), five concrete conventions
(CommonJS, one router per resource, data only through `db/store.js`, error response shape,
`node:test` + `supertest`), and a short architecture note.

I cut the boilerplate intro line, a duplicate single-test command and CI details (Node version).
I kept the note that the in-memory store is shared across tests, because Claude can't easily infer it
from the code and it prevents flaky tests. No secrets and no one-off tasks.

## Permissions (`.claude/settings.json`)
- **allow:** `npm test`, `node --test`, `npm run lint`: safe, read-only, run often.
- **ask:** `git push`: visible to others, so I confirm each time.
- **deny:** `Read(./.env)`, `Edit(./.env)`, `git push --force` / `-f`.

Without the `.env` deny rule, Claude could read real secrets into the conversation. This matters
more here because the repo's `.gitignore` has leading spaces on most lines, so `.env` is **not**
actually ignored (checked with `git check-ignore`). I didn't fix it, to keep this PR to the three
deliverables. The deny rule also has limits: it blocks Claude's Read/Edit tools, not a shell
command like `type .env`, and not a human running `git add .`.

## Verification
- `/memory` opened `./CLAUDE.md`, so it loads as project memory.
- `/permissions` lists my allow, ask and deny rules. In auto mode, `node --test` is not listed
  as allowed, because auto mode turns off broad interpreter rules.
- "How do I run the tests here?" was answered from CLAUDE.md without extra explanation.
