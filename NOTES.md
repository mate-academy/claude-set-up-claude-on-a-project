# Notes

## CLAUDE.md

**What I put in:** a short project description, the commands for running, testing and linting (including how to run a single test), three conventions, and a brief architecture section. The conventions come from patterns already in the code: CommonJS modules, Node's built-in test runner, and errors returned as `{ error: "message" }`. The architecture section covers things that are easy to miss, such as the guard in `server.js` that lets tests import the app without opening a port, and the fact that nothing loads `.env` automatically.

**What I left out:** a full file listing, the list of endpoints, general advice such as "write clean code", and the course instructions. Claude can find the first two by reading the code, and the rest would add length without changing what it does. There are no secrets in the file.

## Permission rules

- **Allow:** `npm test` and `npm run lint`. They are safe and run often, so a prompt each time would only slow things down.
- **Ask:** `git push`, because it publishes work and I want to confirm it each time.
- **Deny:** reading `.env`, and force-pushing with `--force` or `-f`.

The command rules are listed for both Bash and PowerShell because Claude has a separate tool for each on Windows.

**Without the deny rules:** Claude could read real secrets from `.env` into the conversation, where they might be repeated in output or code. A force-push could overwrite commits on the remote, including other people's work. The rules match command text, so they guard against accidents and are not complete protection.

## Extra change: .gitignore

Every pattern after `node_modules/` was indented, so git did not match it, and `.env` and `.claude/settings.local.json` could have been committed. I removed the leading spaces and confirmed the fix with `git check-ignore`.

## Verification

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Small Express 4 REST API (users and health endpoints) backed by an in-memory store. It is the starter repo for a Claude Code course; the README's current project is about Claude configuration only and says not to change the app code.

## Commands

- `npm install`: install dependencies
- `npm run dev`: start the API with file watching on http://localhost:3000
- `npm test`: run all tests (Node's built-in runner)
- `node --test tests/users.test.js`: run one test file
- `node --test --test-name-pattern="GET /health" tests/users.test.js`: run tests matching a name
- `npm run lint`: run ESLint

CI runs lint and tests on Node 22 for every push and pull request.

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES modules; ESLint parses files as scripts.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest or Mocha.
- Return errors as `{ error: "message" }` with the matching HTTP status.

## Architecture

- `server.js` builds the app, mounts each router at its base path, and exports `app`. It only listens when run directly, so tests can import it without opening a port; keep that guard.
- `routes/` has one router file per resource. A new resource needs its own file there and an `app.use` line in `server.js`.
- `db/store.js` owns all data. Routes call its functions rather than holding data themselves. IDs are numbers, so convert `req.params.id` before lookup.
- Store state is module-level: it resets on restart and is shared by all tests in the same file.
- Nothing loads `.env` automatically (there is no `dotenv`); set `PORT` in the shell environment.

{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "permissions": {
    "allow": [
      "Bash(npm test:*)",
      "Bash(npm run lint:*)",
      "PowerShell(npm test:*)",
      "PowerShell(npm run lint:*)"
    ],
    "ask": [
      "Bash(git push:*)",
      "PowerShell(git push:*)"
    ],
    "deny": [
      "Read(./.env)",
      "Bash(git push --force*)",
      "Bash(git push -f*)",
      "Bash(git push * --force*)",
      "Bash(git push * -f*)",
      "PowerShell(git push --force*)",
      "PowerShell(git push -f*)",
      "PowerShell(git push * --force*)",
      "PowerShell(git push * -f*)"
    ]
  }
}