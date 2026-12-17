# Setup notes
## CLAUDE.md
I included a short description of the Express API, the common commands
(`npm run dev`, `npm test`, and `npm run lint`), project conventions, and the
basic architecture.
I deliberately left out obvious details, one-off task instructions, long
documentation, and secrets. The goal was to keep the file useful as persistent
project guidance without making it unnecessarily long.
## Permission rules
I allowed `npm test` because it is a safe command I run frequently. I added an
ask rule for `git push` so a push requires confirmation each time. I denied
reading `.env` and force-pushing because `.env` may contain secrets and a force
push could overwrite remote history.
In a fresh Claude session, `/memory` showed that `CLAUDE.md` was loaded, and
`/permissions` showed the configured allow, ask, and deny rules.
