# Notes

## CLAUDE.md

I included a one-line description, the commands used most often, three conventions, and a short architecture note. I favoured things Claude could easily get wrong: tests use `node:test` rather than Jest, tests in a file share the same in-memory data, and `.env` is not loaded automatically.

I left out anything obvious from the code (CommonJS, the steps for adding a route, the Node version), and notes about this assignment, because they won't matter in later work. There are no secrets in the file. Shorter files are easier to follow and to keep correct.

## Permissions

The rules in `.claude/settings.json` look like this:

```json
{
  "permissions": {
    "allow": ["Bash(npm test:*)", "Bash(npm run lint:*)"],
    "ask": ["Bash(git push:*)"],
    "deny": [
      "Read(./.env)",
      "Bash(git push --force:*)",
      "Bash(git push -f:*)"
    ]
  }
}
```

- **Allow** `npm test` and `npm run lint`: safe and run often, so they shouldn't need a prompt each time.
- **Ask** before `git push`: it affects the shared repository, so I want to confirm each one.
- **Deny** reading `.env`, and force-pushing with `--force` or `-f`.

Without the deny rules, Claude could read real secrets from `.env` into a conversation, or a force-push could overwrite other people's commits. The force-push rules match how the command starts, so a flag placed later (`git push origin main --force`) falls back to the ask rule.

## Verification

Checked with Claude Code 2.1.358, using fresh `claude -p` sessions unless noted:

- `CLAUDE.md` was loaded, and Claude answered "How do I run the tests here?" from it.
- `npm test` ran without a prompt, and all 4 tests passed.
- Reading `.env` was denied by the permission settings.
- In an interactive session, `/memory` shows `CLAUDE.md` as loaded, and `/permissions` shows my allow, ask and deny rules.
