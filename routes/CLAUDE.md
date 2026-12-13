# Routes

- One router file per resource (`users.js` → `/users`, `health.js` → `/health`), mounted in `server.js`.
- Routes never touch data directly: read and write through functions in `db/store.js`. To add a new kind of data, add a store function first.
- Return errors as JSON `{ "error": "<message>" }` with the matching status code (400 bad input, 404 not found). Successful creates return 201.
