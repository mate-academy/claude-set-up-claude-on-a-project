# Notes

## What is in CLAUDE.md

- **Description:** a small Express REST API for users with an in-memory store.
- **Commands:** start the API, run all tests, one test file or one test by name, and run the linter.
- **Conventions:** CommonJS instead of ES modules, data access only through `db/store.js`, tests with `node:test` instead of Jest or Mocha, and one format for errors.
- **Architecture:** how `server.js`, `routes/` and `db/store.js` fit together, plus details that are easy to miss: the `listen` guard, state shared between tests, and that nothing loads `.env`.

## What I left out

- **Details visible in the code**, such as the list of endpoints, dependencies and ESLint rules. Claude can read them there, and a copy would go out of date.
- **Setup and course instructions** from the README. They are for people, or matter only once.
- **Secrets and personal settings.** `CLAUDE.md` is shared through git and loaded into every session.

## Permission rules

The rules are in `.claude/settings.json`, so they can be shared with the project:

- **Allow `Bash(npm test)`:** Claude can run the tests without asking. It is a safe command that is needed often.
- **Deny `Read(./.env)`:** Claude cannot read the `.env` file in the project root.

## Why reading .env is denied

`.env` is where real secrets would live, such as a database URL with a password. Without the rule, Claude could read the file while exploring the project, and the secrets would enter the conversation. From there they could end up in output, code or a commit. Claude can use `.env.example` to see which variables exist.

The rule is not complete protection: a script that Claude runs could still open the file itself.

## Verification

- `/memory` confirmed that `CLAUDE.md` is loaded.
- `/permissions` showed the allow rule `Bash(npm test)` and the deny rule `Read(./.env)`.
