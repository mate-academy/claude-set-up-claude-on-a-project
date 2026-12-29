# Notes

## CLAUDE.md

**Included:** a one-line description, the dev/test/lint commands (plus how to run a single test), four conventions, and a short architecture section. I kept things Claude could otherwise get wrong: CommonJS instead of ES modules, `node:test` instead of Jest, the error response shape, test data being shared within a file, and nothing loading `.env` automatically.

**Left out:** a file-by-file listing, the endpoint list and the dependency list, because Claude can read those from the code. I also left out general advice ("write clean code"), the README's course instructions, and anything secret. A shorter file is easier to follow and to keep up to date.

## Permissions

- **Allow** `npm test` and `npm run lint`: safe, run often, and not worth a prompt each time.
- **Ask** before `git push`: it affects the shared repo, so I want to confirm it.
- **Deny** reading or editing `.env`, and `git push --force` / `-f`.

Without the deny rules, Claude could read real secrets into a conversation or overwrite `.env`, and a force-push could erase commits on the remote.

The force-push rules match the start of a command, so `git push origin main --force` is not denied by them. It still matches the `git push` ask rule, so it needs my confirmation.

## Verification

Checked with Claude Code 2.1.358, in fresh non-interactive sessions (`claude -p`):

- Claude answered "how do I run a single test?" from `CLAUDE.md` without using tools.
- `npm test` ran without being blocked, and all 4 tests passed.
- Reading `.env` was denied by the permission settings.

In a fresh interactive session:

- `/memory` listed the project `CLAUDE.md`, and I could open it from there.
- `/permissions` listed the rules from `.claude/settings.json`: 2 allow, 1 ask and 4 deny.
