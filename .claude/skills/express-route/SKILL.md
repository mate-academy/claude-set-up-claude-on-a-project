---
name: express-route
description: Use when adding or changing an Express route or endpoint in this repo (files in routes/, mounts in server.js, store functions in db/store.js, or route tests). Not for other kinds of work.
---

# Express route conventions

Follow these rules when adding or changing a route. Reference files: `routes/users.js`, `db/store.js`, `tests/users.test.js`.

## Structure

- One router file per resource: `routes/<resource>.js`. Start with `const express = require("express");`, then `const router = express.Router();`, end with `module.exports = router;`.
- CommonJS only (`require` / `module.exports`). ESLint uses `sourceType: "script"` and rejects `import`/`export`.
- Mount new routers in `server.js` with `require("./routes/<resource>")` and `app.use("/<resource>", ...)`. Routes inside the file use relative paths (`"/"`, `"/:id"`).
- Put a one-line comment above each handler: `// METHOD /path — what it does`.
- Handlers are small and synchronous-style: read input, validate, call the store, respond.

## Data access

- Touch data only through functions exported from `db/store.js`. Never hold, import or mutate data arrays in a route.
- If a route needs a new operation, add a function to `db/store.js` and add it to its `module.exports`.
- The store is in-memory and resets on restart; don't add persistence.

## Validation

- Validate input at the top of the handler, before calling the store.
- Convert path ids with `Number(req.params.id)` before lookup.
- Required body fields: destructure from `req.body` and reject with 400 if any are missing (`!name || !email`).
- Return early (`return res.status(...)...`) on every failure so the success path stays last.

## Responses and errors

- Success: `res.json(data)` for 200; `res.status(201).json(created)` for creates.
- Errors: always `res.status(code).json({ error: "message" })`. Never plain text, `res.send` for errors, or thrown errors.
- Use 400 for invalid or missing input, 404 for a missing resource (`"User not found"` style: capitalised resource, short message). Validation messages name the fields (`"name and email are required"`).

## Tests

- Add tests to `tests/<resource>.test.js` (or extend the existing one) using `node:test`, `node:assert` and `supertest`. No Jest or Mocha.
- Import the app with `require("../server")` and call `request(app)`. Never call `app.listen` in tests.
- One `test("METHOD /path <expected behaviour>", async () => { ... })` per case. Assert `res.status` and, where relevant, `res.body` (e.g. `res.body.error`).
- Cover the success path plus each error path (400 validation, 404 not found).

## Before finishing

- Run `npm run lint` and `npm test`; CI runs lint then tests and both must pass.
