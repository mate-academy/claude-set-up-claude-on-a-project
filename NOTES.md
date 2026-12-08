
# Project Setup Notes

## 1. What did I include in CLAUDE.md, and what did I leave out?

I included a short description of the Express API, commonly used commands, coding conventions, and the project architecture. These instructions help Claude understand the project and work consistently.

I deliberately left out details that are already obvious from the code, one-time tasks, long explanations, and sensitive information. I also avoided including actual secrets or environment variable values.

## 2. Which permission rules did I add, and what could go wrong without the deny rule?

I allowed Claude to run `npm test` without asking every time. I added an ask rule for `git push` so that Claude must request confirmation before sending changes to GitHub. I denied access to `.env` and force-push commands to protect private information and prevent accidental overwriting of Git history.

Without these deny rules, sensitive environment information could be exposed or important Git history could be overwritten.

## 3. Verification

I verified that Claude Code loads the project instructions from CLAUDE.md using `/memory`. I also checked `/permissions` and confirmed that the allow, ask, and deny rules are configured. Finally, I asked Claude how to run the tests, and it correctly identified `npm test`.