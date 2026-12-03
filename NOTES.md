# NOTES

## What I kept in CLAUDE.md

I kept four things: a one-line project description, the main commands (`dev`, `test`, `lint`), the coding rules (CommonJS, tests with `supertest`), and a short architecture overview. Claude needs these in every session. I removed the extra examples because Claude already knows them or can find them in the code. A short file is easier to read and follow.

## Permission rules

The rules are in `.claude/settings.json`.

- **Allow `npm test`.** Tests are safe and I run them often, so I don't want a prompt every time.
- **Ask before `git push`.** A push sends my work to a shared remote, so I want to confirm each one.
- **Deny reading `.env`.** This file can hold secrets like API keys or database passwords. I don't want them in the chat, in code, or in commits. This rule only blocks the Read tool, so a shell command like `cat .env` would need its own deny rule.

## How I checked it

In a new session:

- I ran `/memory` and saw that `CLAUDE.md` was loaded.
- I ran `/permissions` and saw the allow, ask and deny rules.
- I asked Claude how to run all the tests, and it answered `npm test`.
