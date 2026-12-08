# Setup notes

`CLAUDE.md` records the commands used for development and verification, the router/store boundaries, and the no-listener rule for tests. I left out generic coding advice, one-off tasks, and secrets so the file stays useful in a fresh session.

The settings allow the exact `npm test` command and ask before a Git push. Denying a direct read of `.env` helps keep credentials out of the session. Blocking common force-push commands helps prevent overwriting someone else's commits on a remote branch. These rules do not replace secret hygiene or GitHub branch protection.

## Verification
Claude Code is signed out on the test machine, so the required fresh-session checks are pending. Once signed in, verify that `/memory` shows the project `CLAUDE.md`, `/permissions` lists the allow, deny, and ask rules, and Claude answers the test-command question with `npm test`.
