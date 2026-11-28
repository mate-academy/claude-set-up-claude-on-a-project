# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚙️ Commands

The following commands are frequently used for development, quality assurance, and running the application:

*   **Install Dependencies:** `npm install`
*   **Run Application:** `npm run dev` (Starts the API on http://localhost:3000)
*   **Run All Tests:** `npm test` (Runs tests in the `tests/` directory)
*   **Lint Code:** `npm run lint` (Checks code style consistency)
*   **Run Single Test:** While the provided code doesn't expose a direct "single test" CLI command, you can target specific files using Jest CLI flags if needed, but `npm test` covers the baseline functionality.

## 🏗️ Architecture

This project is an Express API built around a modular structure:

*   **Entry Point:** The application starts at `server.js`, which initializes the Express server and integrates all defined routes.
*   **Routing:** Resources are defined in the `routes/` directory. Each key resource (e.g., users, health) has its own dedicated file (e.g., `routes/users.js`).
*   **Data Layer:** Data access is centralized through `db/store.js`, which currently implements a simple in-memory data helper.
*   **Testing:** Unit/integration tests are located in the `tests/` folder (e.g., `tests/users.test.js`).

## 🛡️ Conventions

*   **Separation of Concerns:** Route logic (endpoints, middleware) must be kept separate from data manipulation, which must be abstracted through `db/store.js`.
*   **API Structure:** The API follows a resource-based model, where each functional unit resides in its own file within the `routes/` folder.
