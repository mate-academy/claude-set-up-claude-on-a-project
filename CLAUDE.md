# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

### Build
```bash
npm run build
```
Builds the project using TypeScript and Babel.

### Lint
```bash
npm run lint
```
Runs ESLint to check for code style issues.

### Test
```bash
npm test
```
Runs all unit and integration tests using Jest.

### Run Single Test
```bash
npm test -- --testPathPattern="your-test-file-name"
```
Runs tests matching the given pattern.

## Architecture Overview

The application follows a layered architecture:
1. **Presentation Layer**: React components for UI
2. **Business Logic Layer**: TypeScript services handling core functionality
3. **Data Access Layer**: MongoDB ORM with TypeORM
4. **API Gateway**: Express.js handling HTTP requests
5. **Utility Layer**: Shared helpers and utilities

Key patterns include:
- API-first design for microservices
- Domain-Driven Design (DDD) for business logic
- Event Sourcing for critical operations

## Tools/Integrations

- **TypeScript**: Static typing for all code
- **React**: Frontend framework
- **MongoDB**: Document store database
- **Jest**: Testing framework
- **ESLint**: Code quality tool
- **Docker**: Containerization

## Notes

- Always use `npm run build` before deploying
- Test coverage minimum: 85%
- Commit messages must follow Conventional Commits
- API endpoints follow OpenAPI 3.0 spec

Co-Authored-By: Claude Code <noreply@anthropic.com>
🤖 Generated with [Claude Code](https://claude.com/claude-code)