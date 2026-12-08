# Setup notes

`CLAUDE.md` records the commands used for development and verification, the router/store boundaries, and the no-listener rule for tests. I left out generic coding advice, one-off tasks, and secrets so the file stays useful in a fresh session.

The settings allow the exact `npm test` command and ask before a Git push. Denying a direct read of `.env` helps keep credentials out of the session. Blocking common force-push commands helps prevent overwriting someone else's commits on a remote branch. These rules do not replace secret hygiene or GitHub branch protection.

## Verification
I started a fresh Claude Code session from the corrected branch.

- `/memory` showed `./CLAUDE.md` under Project instructions.
- `/permissions` showed `Bash(npm test)` under Allow, `Bash(git push *)` under Ask, and `Read(./.env)` and `Bash(git push --force*)` under Deny.
- When asked which command runs the test suite, Claude answered `npm test`. It did not execute the command.
