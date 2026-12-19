# Notes

## Which server did you connect, why is it useful here, and what did your permission rule allow?

I haven't connected an MCP server to this project: there is no `.mcp.json`. This branch also adds no permission rule: its `.claude/settings.json` contains only hooks. My permission rules are in a separate pull request (#719), from the `set-up-claude` branch.

## What repeated way of working did your skill capture, and how did you word the description so it fires?

The `add-endpoint` skill captures how an endpoint is built here: the route handler, `{ error: "..." }` responses, and `node:test` + supertest tests. The description triggers on new or different API behavior, even without the words "route" or "endpoint" ("let clients delete a user"), and excludes explaining code, running tests or lint, and work on hooks, config, CI, docs or git. In one run each, the delete-a-user request triggered it, while a question about the 404 and a request to run the tests did not.

## What command did you add, and what makes it worth a shortcut?

I haven't added a custom command yet: there is no `.claude/commands/` directory.

## What hook did you set — does it react or prevent, and on which event?

An auto-format hook that reacts: it runs on `PostToolUse` with the matcher `Write|Edit` and applies Prettier to the edited JavaScript file. The project also has an earlier `PreToolUse` hook on `Bash` that acts before `git commit`: it removes `console.log` lines from staged files and blocks the commit if any remain.

## What did you run headless, and what did you lock down?

I ran `claude -p` in throwaway clones to test that the skill triggers and that the format hook fires. The skill runs used `--permission-mode acceptEdits` and pre-approved only `npm test`, `npm run lint` and the `Skill` tool through `--allowedTools`; the hook run used `acceptEdits` alone. This limits what runs without asking, but it is not a full lockdown: I set no deny rules or `--disallowedTools`.
