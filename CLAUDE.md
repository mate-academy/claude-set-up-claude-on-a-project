# CLAUDE.md

This project is an Express API that provides endpoints for managing users and checking the health of the application.

## ⚙️ Commands

The following commands are frequently used for development, quality assurance, and running the application:

*   **Install Dependencies:** `npm install`
*   **Run Application:** `npm run dev` (Starts the API on http://localhost:3000)
*   **Run All Tests:** `npm test` (Runs tests in the `tests/` directory)

## 🏗️ Architecture

This project is an Express API built around a modular structure:

*   **Entry Point:** The application starts at `server.js`, which initializes the Express server and integrates all defined routes.
*   **Routing:** Resources are defined in the `routes/` directory. Each key resource (e.g., users, health) has its own dedicated file (e.g., `routes/users.js`).
*   **Data Layer:** Data access is centralized through `db/store.js`, which currently implements a simple in-memory data helper.
*   **Testing:** Unit/integration tests are located in the `tests/` folder (e.g., `tests/users.test.js`).

## 🛡️ Conventions

*   **Separation of Concerns:** Use `db/store.js` only for data manipulation. Don't include data logic in any other files.
*   **API Structure:** Use one file per resource under `routes/`.
