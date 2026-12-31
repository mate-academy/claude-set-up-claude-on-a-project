# Notes

## What I put in CLAUDE.md, and what I left out
I included a one-line description, the commands used most often, four
"use X, not Y" conventions and a short architecture note. These are the things
Claude would otherwise have to guess or ask about in every session.

I left out details Claude can read from the repo, such as the CI setup and how
to filter tests by name. I also left out secrets and one-off tasks. A shorter
file is easier to follow and to keep up to date.

## Permission rules
- **Allow** `Bash(npm test)`: it is safe and used often.
- **Ask** `Bash(git push *)`: it affects the shared repo, so I want to confirm it.
- **Deny** `Read(./.env)`: that file can hold real secrets. Without this rule,
  Claude could read them and they could end up in the conversation or in code.
  This blocks direct reads, but isn't a complete barrier: a script Claude runs
  could still load the file.

## Verification
In a new session, `/memory` shows CLAUDE.md loaded and `/permissions` shows my
allow, ask and deny rules.

## Something I noticed
Most lines in `.gitignore` start with spaces, so `.env` and
`.claude/settings.local.json` are not actually ignored. I left it unchanged
because it is outside this task, and staged only the three intended files.
