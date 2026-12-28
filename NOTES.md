# Notes

## CLAUDE.md

I included a one-line description, the commands I run often (dev, test, lint and running a single test), four conventions, and a short architecture section. The conventions are things Claude could easily get wrong, such as using ES modules or Jest when this project uses CommonJS and `node:test`. The architecture section covers what isn't obvious from one file, such as why `server.js` only listens when it is run directly.

I left out a full file listing, the endpoint details and general advice like "write clean code", because Claude can read the code for the first two and the last one doesn't change what it does. I also left out the course instructions, since they are one-off tasks, and anything sensitive. `CLAUDE.md` is loaded in every session, so each extra line costs context and makes the important rules easier to miss.

## Permission rules

- **Allow:** `npm test`, `npm run lint` and `node --test tests/*`. They are safe and run often, so a prompt each time would only slow things down.
- **Ask:** `git push`, because it sends work off my machine and I want to confirm it first.
- **Deny:** reading `.env`, and force-pushing with `--force` or `-f`.

Without the deny rules, Claude could read real secrets from `.env` into the conversation, and they could end up in code or logs. A force-push could overwrite commits on the remote, including other people's work. The rules are not complete protection: a script that opens `.env` itself could still get past the `Read` rule, so secrets still need care.

## Verification

In a fresh session, `/memory` showed the project `CLAUDE.md` as loaded, and `/permissions` listed my allow, ask and deny rules. When I asked "How do I run the tests here?", Claude answered `npm test` without any extra explanation from me.
