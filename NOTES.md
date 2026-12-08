# Setup notes

`CLAUDE.md` records the commands used for development and verification, the router/store boundaries, and the no-listener rule for tests. I left out generic coding advice, one-off tasks, and secrets so the file stays useful in a fresh session.

The settings allow the exact `npm test` command, ask before a Git push, and deny a direct read of the project’s `.env` and common force-push commands. Those rules guard against routine mistakes. They are not a substitute for keeping secrets out of the workspace or protecting branches on GitHub.

## Verification
Pending Claude Code sign-in for the interactive checks. In a fresh session, run `/memory` to check that `CLAUDE.md` loaded, inspect the rules under `/permissions`, and ask how to run the tests. Expected answer: `npm test`. These checks have not been recorded as passed.
