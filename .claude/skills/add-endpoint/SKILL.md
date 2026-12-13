---
name: add-endpoint
description: Use when adding a new endpoint or route to the API, e.g. "add an endpoint", "add a route", "add a GET/POST for ...".
---

# Add an endpoint

Follow these steps in order.

1. **Pin down the endpoint.** Work out the method, path, request body or params, and the success response. If any of these is unclear, ask before writing code.

2. **Store function first.** If the endpoint reads or writes data that `db/store.js` has no function for, add one there and add it to `module.exports`. Routes never touch the data arrays directly. Return `undefined` when an item is missing, as `getUserById` does.

3. **Write the route** in `routes/<resource>.js`, one router per resource:
   - Add a comment above it in the form `// METHOD /path — what it does`.
   - Convert `:id` params with `Number(req.params.id)`.
   - Bad or missing input: `return res.status(400).json({ error: "<field> is required" })`.
   - Not found: `return res.status(404).json({ error: "<Thing> not found" })`.
   - Successful create: `res.status(201).json(item)`. Other successes: `res.json(...)`.

4. **Mount it** if it's a new resource: `require` the router in `server.js` and add `app.use("/<resource>", <resource>Routes);` next to the existing ones.

5. **Write tests** in `tests/<resource>.test.js`, adding to the file if it exists. Use `node:test`, `node:assert` and `supertest` against `require("../server")`, and never start a real server. Cover the success case and each error status the route can return.

6. **Check.** Run `npm install` if `node_modules` is missing, then `npm run lint` and `npm test`. Fix any failure and run both again until they pass, since CI runs the same two commands.

7. **Report** the endpoint's method and path, the files you changed, and the lint and test results.
