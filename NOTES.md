# My Personal Notes

## Question 1

What did you put in your CLAUDE.md, and what did you deliberately leave out, and why?

I've put the structure Commands, Conventions, and Architecture. I know what I need to run for which reason, the conventions of how to process for different tests, and with the architecture, where the different files are.

I've left out any secrets, the reason being because this document will be shared with anyone who clones or forks the repo, either from my team or the public.

I also left out the one-off course instruction about not changing the app code, because it only applies to this assignment. I left out anything obvious from the code and didn't paste the README, to keep the file short.

## Question 2

Which permission rules did you add, and what could go wrong without your deny rule?

I added in allow to do the npm test.
I added to ask for the git push.
I denied to Read .env file, and to do git force push.

.env would contain the secrets that should not be shared to anyone. It is important that any read be denied.
The force push risks rewriting the remote branch's history, and can wipe out commits from teammates have pushed.

In a fresh session, /memory showed CLAUDE.md as loaded, and /permissions showed my allow, ask and deny rules.


