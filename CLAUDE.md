# claude-course-starter

A small Express API that lists, fetches and creates users, backed by an in-memory store.

## Commands

- `npm run dev` — start the API on http://localhost:3000, restarting on file changes
- `npm test` — run all tests
- `node --test tests/users.test.js` — run one test file
- `npm run lint` — check code style; CI runs lint and tests on every push

## Conventions

- Use CommonJS (`require` / `module.exports`), not ES `import` / `export`: ESLint rejects ES modules here.
- Read and write data through the functions exported by `db/store.js`, not from arrays or state inside a route file.
- Return errors as `res.status(<code>).json({ error: "<message>" })`, not as plain text.
- Write tests with `node:test`, `node:assert` and `supertest`, not Jest. Import `app` from `../server`; do not call `app.listen` in a test.
- Stage files by name, not with `git add .`: the `.env` line in `.gitignore` is indented, so git does not ignore `.env`.

## Architecture

- `server.js` — entry point: mounts the routers and exports `app`. It opens a port only when run directly.
- `routes/` — one file per resource. To add one, create `routes/<resource>.js` and mount it in `server.js`.
- `db/store.js` — the only data access layer. Data lives in memory and resets on every restart.
