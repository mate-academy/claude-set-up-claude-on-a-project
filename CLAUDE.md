# CLAUDE.md

Guidance for this repository.

Express 4 API (CommonJS, Node 22 in CI) 
App code under `routes/`, `db/`, `server.js`

## Conventions

- Use `require`/`module.exports`, not `import`/`export` (ESLint `sourceType: script`).
- Write tests with `node:test` + `node:assert` + `supertest`, not Jest/Mocha. Put them in `tests/<resource>.test.js`.
- Import `app` from `server.js` in tests, not start a listener. Never call `listen` outside the `require.main === module` guard.
- Read and write data through `db/store.js`, not directly from route files.
- Add one router file per resource in `routes/` and mount it in `server.js`, not inline handlers in `server.js`.
- Return errors as `res.status(<code>).json({ error: "<message>" })`, not plain text or `res.send`.
- Convert `req.params.id` with `Number(...)` before lookup; store ids are numbers.
- Use 400 for missing body fields, 404 for unknown ids, 201 for creation, as in `routes/users.js`.
