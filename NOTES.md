# Notes

## What I put in CLAUDE.md, and what I left out

I kept what Claude cannot guess from a quick look at the code: the commands, the rules that break something when ignored, and where each kind of code goes. For example, an ES `import` fails the linter here, so "use CommonJS" is worth a line.

I left out the list of endpoints, the dependencies and the setup steps, because the code, `package.json` and the README already say them and a copy would go stale. I also left out secrets and one-off tasks, because this file is committed and loaded in every session.

One line covers something I did not expect. The README says `.gitignore` already ignores `.env`, but that line starts with spaces, so git does not match it (`git check-ignore .env` finds nothing). I did not change `.gitignore`, because it is outside this task, so `CLAUDE.md` says to stage files by name.

## Which permission rules I added

- **Allow** `npm test` and `npm run lint`: they are safe, and Claude runs them often.
- **Ask** before `git push`: it changes what other people see, so I want to confirm it each time.
- **Deny** reading `.env` and force-pushing.

Without the deny rules, Claude could read real secrets into a conversation while looking for a setting, or a force-push could overwrite commits on the remote. The rules have limits: `git push origin main --force` does not start with `git push --force`, so the ask rule on `git push` is what catches it.

I ran `/memory` and `/permissions` to check the setup: the project `CLAUDE.md` is loaded as project memory (`/context` lists it too), `npm test` and `npm run lint` appear under Allow, and when I had Claude try to read `.env`, the call was denied.
