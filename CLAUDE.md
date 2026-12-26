# Express API

This project is a Node.js Express API that provides HTTP endpoints for managing application resources.

## Commands

- Install dependencies: `npm install`
- Start the development server: `npm run dev`
- Run tests: `npm test`
- Run lint checks: `npm run lint`

## Conventions

- Follow the existing code style and naming conventions.
- Keep route handlers focused on HTTP requests and responses.
- Validate incoming request data.
- Return appropriate HTTP status codes.
- Run tests and lint checks before submitting changes.
- Never commit credentials or sensitive information.

## Architecture

- `server.js` is the application entry point.
- `routes/` contains one route file per resource.
- `db/store.js` handles all data access.
- Route handlers must use `db/store.js` for data operations.
