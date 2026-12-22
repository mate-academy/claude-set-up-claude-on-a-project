# Setup Notes

## CLAUDE.md

I added a short project description, frequently used commands, coding conventions, and architecture information.

I deliberately left out detailed implementation explanations and unnecessary information to keep the instructions clear and concise.

## Permission Rules

I added the following rules:

- Allow `npm test` and `npm run lint` because they are safe and frequently used commands.
- Ask for confirmation before `git push` to prevent accidental changes to the remote repository.
- Deny reading `.env` to protect sensitive information.
- Deny force push to prevent overwriting remote Git history.

Without the deny rules, Claude could access sensitive environment variables or accidentally overwrite remote commits.

## Verification

- `/memory` confirmed that `CLAUDE.md` was loaded.
- `/permissions` confirmed that the allow, ask, and deny rules were configured.
