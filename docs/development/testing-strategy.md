# Backend Testing Strategy

## 1. Overview

This document defines the backend testing strategy, conventions, and tools used in Ricardo Portfolio API.

The goal is to ensure code reliability, maintainability, and compatibility with the modular backend architecture.

## 2. Testing Stack

- Node.js
- Express 5
- TypeScript
- Vitest 5
- Supertest
- Mongoose

## 3. Test Organization

Tests are colocated with their corresponding source files.

Examples:

- `src/app.spec.ts`
- `src/modules/technologies/technology.service.spec.ts`
- `src/modules/technologies/technology.routes.spec.ts`

A separate global testing directory is not required.

## 4. Naming Conventions

- Test files use the `.spec.ts` suffix.
- Use `describe()` to group related tests.
- Use `it()` to describe expected behavior.
- Test descriptions must be written in English.
- Prefer behavior-oriented tests over implementation details.

## 5. Unit Testing

Use Vitest to test services and business logic.

Recommended validations:

- Default query filters.
- Optional filtering parameters.
- Sorting behavior.
- Returned data.
- Expected service behavior.

Use `vi.fn()` and `vi.mock()` to replace dependencies.

## 6. HTTP Endpoint Testing

Use Supertest with the exported Express application.

Verify:

- HTTP status codes.
- JSON response structures.
- Query parameters.
- Request validation.
- Error handling.

Tests must not require a running HTTP server.

## 7. Database Isolation

Unit and HTTP endpoint tests must not connect to MongoDB Atlas.

Use Vitest mocks to replace Mongoose models or service dependencies.

The database connection is initialized in `server.ts`, separately from the Express application exported by `app.ts`.

## 8. Test Execution

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

The `npm test` command uses `vitest run` and is suitable for noninteractive execution.

A successful execution must return exit code `0`.

## 9. Testing Principles

- Keep tests isolated and deterministic.
- Avoid real database dependencies.
- Reset or clear mocks when necessary.
- Prefer simple, readable test cases.
- Test observable behavior rather than private implementation details.
- Follow the existing modular backend architecture.

## 10. Current Test Coverage

The initial testing foundation includes:

- Health endpoint validation.
- Technologies service filtering and sorting.
- Technologies endpoint response validation.
- Query parameter handling.
- Invalid category validation.
- Mocked database and service dependencies.

The latest validated execution completed 14 tests across 6 test files.

Full application test coverage is not part of this initial setup.