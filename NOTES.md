# Notes

## CLAUDE.md
I included a one-line description, the three commands I run often, coding conventions and a short architecture overview. I left out dependency versions, the endpoint list and anything else Claude can read from the code, as well as one-off tasks and secrets, to keep the file short and current.

## Permissions
- Allow: `npm test` and `npm run lint` are safe and frequent.
- Ask: `git push`, because it publishes my work.
- Deny: reading `.env` and force-pushing. Without these rules Claude could expose secrets from `.env` or overwrite history on the remote branch.

## Verification
I checked in a fresh session that `/memory` shows `CLAUDE.md` as loaded and `/permissions` shows the rules above.
