# Workspace Billing Service (Intentionally Imperfect)

A small Node.js + Express service demonstrating a simple "user workspace and billing access" domain. The code runs correctly but intentionally contains several quality issues for review and refactoring practice.

## Features
- Routes: `/users`, `/workspaces`, `/billing/charge`
- In-memory repositories (mock-friendly)
- Separation of concerns: controllers (web), services (domain), repositories (infra)
- Tests using Node's built-in test runner (node:test)

## Intentional Issues
1. Overly large function: `src/web/controllers/workspace.controller.js#createWorkspace` handles parsing, validation, business calls, and response formatting.
2. Duplicated business logic: discount calculation appears in both `workspaceService.calculateDiscount` and `billing.service.js#computeDiscountForUser`.
3. Inconsistent naming: some modules use `snake_case`, others `camelCase`; mixed file naming (`workspace.controller.js` vs `billing.service.js`).
4. Minimal error handling: global error handler returns a generic message; some services throw generic errors.
5. Shallow tests: tests assert only status codes and do not check response bodies or edge cases.
6. Low ownership clarity: controllers do some service logic (e.g., billing eligibility in workspace controller) and noisy logging.

## Getting Started

### Requirements
- Node.js 20+

### Install
```
npm install
```

### Run
```
npm start
```

Server starts on port 3000.

### Test
```
npm test
```

## API Examples
- Create user: `POST /users` with `{ "name": "A", "email": "a@example.com" }`
- List users: `GET /users`
- Create workspace: `POST /workspaces` with `{ "user_id": "...", "workspaceName": "Team" }`
- Charge billing: `POST /billing/charge` with `{ "userId": "...", "workspaceId": "...", "amount": 100 }`

## Notes
This codebase is intentionally structured to expose opportunities for improvement in maintainability, consistency, readability, architecture, and testing. Use it as a baseline for automated code review and refactoring workflows.
