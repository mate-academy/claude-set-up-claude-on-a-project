# Setup Notes

## CLAUDE.md

I included the project description, frequently used commands,
coding conventions, and architectural constraints.

I deliberately removed generic introductions, redundant
information, and course-specific context to keep the
instructions concise and relevant. I excluded secrets and
one-off tasks to avoid unnecessary context and security risks.

## Permission Rules

I allowed the Bash commands for testing and linting (npm test and
npm run lint) because they are frequently used for quality
validation.

I added a Bash ask rule for git push to maintain human oversight
when publishing changes.

I denied reading .env to reduce the risk of exposing secrets,
and denied force pushes through Bash to help prevent unintended
changes to remote Git history.

## Verification

I started a fresh Claude Code session and confirmed that
/memory showed the project's CLAUDE.md and /permissions
displayed the configured rules.

Claude correctly explained how to run the tests without
additional instructions. All four automated tests passed,
and ESLint reported no issues.
