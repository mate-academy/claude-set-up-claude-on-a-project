# Notes

## What I put in CLAUDE.md, and why

I used the 3 recommended sections: commands, architecture and conventions.

"Commands" is built on the repos readme, plus how to run a single test.
"Architecture" explains how the files work together and how a request flows through server.js -> routes/ -> db/store.js
"Conventions" includes running `npm test` and `npm run lint` after code changes, because CI fails the PR otherwise.

My personal preferences (I am new to coding, so I want plain-language explanations, inspired by the Explanatory output style in `/config` → Output style) live in `CLAUDE.local.md`, which is git-ignored. They are about me, not the project, so they should not be shared with everyone who clones the repo.

## What I deliberately left out, and why

Anything that is self explanatory, can be reasonably inferred by Claude, general advice that Claude most likely knows

## Permission rules

allow = safe commands used constantly (tests, lint, git status/diff);
ask = git push, because it publishes to GitHub;
deny = reading .env, force-push, rm -rf.

## What could go wrong without the deny rules

Claude could read secrets from .env and repeat them in chat or a commit;
a force-push can overwrite history on GitHub; rm -rf deletes permanently.

## Extra: .gitignore fix

In the original `.gitignore`, every line after `node_modules/` starts with three spaces. Git treats leading spaces as part of the pattern, so `   .env` only matches a file literally named "   .env".
Verified in a fresh repo with the original file: `git check-ignore -v .env` matches nothing and `git status` lists `.env` as untracked. After removing the spaces, `git check-ignore -v` reports `.gitignore:2:.env` and `.gitignore:7:.claude/settings.local.json`.
I also added `CLAUDE.local.md` so personal instructions stay local.

## Changes after review

- Moved the "Working with me" preferences out of CLAUDE.md into the git-ignored `CLAUDE.local.md`.
- Removed the "don't modify app code" scope rule: later course projects build on this repo, so it would block them. Kept the test/lint rule as a convention.
- Kept the `.gitignore` fix, with the evidence above.

## Verification

 /memory shows CLAUDE.md loaded, /permissions shows the rules.
