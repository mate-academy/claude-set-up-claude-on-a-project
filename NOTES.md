Notes

CLAUDE.md

I kept the project description, the main commands, coding conventions, and a short architecture overview.

I removed extra explanations and commands for running individual tests because I wanted to keep the file short and easy to understand. I did not include secrets or temporary tasks.

Permissions

I allowed npm test because it is a command I will use often.

I added an ask rule for git push because I want to confirm changes before sending them to GitHub.

I denied reading .env to protect sensitive data and denied git push --force to avoid accidentally overwriting Git history.

Verification

I restarted Claude Code and checked /memory and /permissions. My CLAUDE.md was loaded, and the allow and deny rules were displayed.

I also asked Claude how to run the tests, and it correctly answered npm test using my CLAUDE.md.

All 4 tests passed, and the linter reported no errors.
