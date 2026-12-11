# Notes

- What I removed:
  - The course description from the intro line ("used as the starter project for the Claude Code course").
  - How the scripts work: "with node --watch (restarts on file changes)" and "(node --test, picks up tests/\*.test.js)". package.json already shows both.
  - "ESLint (eslint:recommended)" from the lint command.
  - The ESLint reason behind the CommonJS rule ("ESLint parses files as sourceType: "script"").
  - "Don't add Jest, Mocha…" became "Don't add another test framework". It's the same rule with fewer words.
  - "mounts each router under /users, /health" from the server.js line.
  - The db/store.js description: "in-memory array standing in for a database" and "Data resets on restart".
  -  "Real values live in .env", shortened into the rule "never read or commit .env".
- What I kept, shortened where possible:
  - Commands: 
    - dev with the PORT override, test, the single-test command, and lint, plus the rule that CI runs lint then tests on Node 22 and both must pass.
  - Code rules:
    - CommonJS only.
    - Tests use node:test, node:assert and supertest, with no other test framework.
    - Routes go through db/store.js.
    - The error JSON format, with 400 for invalid input and 404 for missing records.
    - Unused params named \_, req, res or next.
  - Architecture:
    - The require.main === module guard and why tests need it.
    - How to add a new resource.
    - Tests share one store per run.
    - Never read or commit .env.
- Permissions
  ```jsonc
  {
    "permissions": {
      "allow": ["Bash(npm test:*)"],
      "ask": ["Bash(git push:*)"],
      "deny": ["Read(./.env)", "Bash(git push --force:*)"]
    }
  }
  
  ```