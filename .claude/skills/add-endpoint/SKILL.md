---
name: add-endpoint
description: Conventions for adding or changing an HTTP endpoint in this Express API (route handler, `{ error }` responses, supertest tests). Use when the request means new or different API behavior, such as a new route or method, a new resource, or changed validation or status codes, even if the words "route" or "endpoint" are not used (e.g. "let clients delete a user"). Do not use for explaining or reviewing existing code, running tests or lint, or work on hooks, config, CI, docs or git.
---

# Adding or changing an endpoint

## Route

- Put it in the resource's file in `routes/`. A new resource gets a new file that exports `express.Router()`, mounted in `server.js` with `app.use("/<plural>", router)`. CommonJS only.
- Above each handler, one comment: `// DELETE /users/:id — remove a user, or 404 if it doesn't exist`.
- Data goes through functions exported by `db/store.js`. Routes never hold or mutate data themselves; add a store function if one is missing.
- Convert path ids with `const id = Number(req.params.id);`.

## Responses

- Errors are always `return res.status(<code>).json({ error: "<message>" });`, with no other keys and no `res.send` or `sendStatus`.
- Missing record: 404, `"<Resource> not found"` (`"User not found"`).
- Invalid input: 400, a sentence naming the fields (`"name and email are required"`). Validate in the handler, before calling the store.
- Success returns the bare object or array with no `{ data }` wrapper. Creation returns 201.
- There is no error middleware and no validation library; don't add either for one endpoint.

## Tests

- File: `tests/<resource>.test.js`, or the existing file for that resource.
- `node:test`, `node:assert` and `supertest` only, against the imported app:

```js
const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../server");

test("GET /users/:id returns 404 for a user that does not exist", async () => {
  const res = await request(app).get("/users/9999");

  assert.strictEqual(res.status, 404);
  assert.strictEqual(res.body.error, "User not found");
});
```

- Flat `test()` calls named `"<METHOD> <path> <behavior>"`, without `describe` blocks.
- Cover the success case and every error status, asserting `res.body.error` for errors.
- The store is in memory and shared by all tests in one file. A test that changes or deletes a record creates its own with `POST` first.

## Finish

Run `npm test` and `npm run lint`. Leave no `console.log` in the code.
