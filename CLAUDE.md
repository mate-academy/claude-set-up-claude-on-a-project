# CLAUDE.md

A small Express REST API (users + health check) backed by an in-memory store

## Commands

- `npm run dev`: start the API with auto-reload on http://localhost:3000 
- `npm test`: run all tests with the built-in Node test runner (`node --test`)
- `node --test tests/users.test.js`: run one test file
- `node --test --test-name-pattern="404" tests/users.test.js`: run tests whose name matches
- `npm run lint`: run ESLint over the whole repo

CI (`.github/workflows/ci.yml`, Node 22) runs `npm run lint` and then `npm test` on every push and PR. Both must pass.

## Conventions

- Use CommonJS (`require` / `module.exports`). ESLint is set to `sourceType: "script"`.
- Use `node:test` + `node:assert` + `supertest` for tests, not Jest or Mocha. Import `app` from `server.js`; don't start a real server.
- Route handlers access data only through `db/store.js` functions. Never touch the `users` array directly.
- Return errors as JSON `{ "error": "<message>" }` with the right status (400 invalid input, 404 not found).
- Don't read or edit `.env`. Document new config in `.env.example` instead.

## Architecture

- `server.js` builds the Express app, mounts one router per resource (`/users`, `/health`), and exports `app`. It calls `listen()` only when `require.main === module`, so tests can import it without opening a port.
- `routes/<resource>.js`: one `express.Router()` per resource. To add a resource, create a new route file and mount it in `server.js`.
- `db/store.js`: in-memory data with an auto-increment ID counter. It resets on every restart, and tests share its state within a run.
