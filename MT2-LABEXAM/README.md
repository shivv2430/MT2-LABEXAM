# MT2 Lab Exam - ABC Company Employee Directory

This project contains a simple Express.js REST API for managing employee records at ABC Company, along with a MongoDB script covering CRUD queries and bulk write operations.

## Project Files

- `expressApp.js`: Express 5 server with in-memory employee data, CRUD endpoints, request logging, and error handling middleware.
- `employees.mongodb.js`: MongoDB script (`companyDB`) with sample inserts, filtered queries, updates, and `bulkWrite` operations.
- `package.json`: Project metadata and dependencies (`express`).

## Getting Started

1. Open the project folder:
   ```bash
   cd MT2-LABEXAM
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Express server:
   ```bash
   node expressApp.js
   ```

By default, the server runs at `http://localhost:3000` (or the port set in `process.env.PORT`).

## API Endpoints

- `GET /` - Welcome page for the ABC Company employee directory.
- `GET /contact` - Company office address and working hours.
- `GET /employees` - Get all employees. Supports optional `?department=IT` query filtering.
- `GET /employees/:id` - Get a single employee by ID.
- `POST /employees` - Add a new employee. Requires `id`, `name`, `department`, `designation`, `salary` (positive number), and `leavesLeft`.
- `PUT /employees/:id` - Update an existing employee by ID.
- `DELETE /employees/:id` - Remove an employee by ID.

## Running the MongoDB Script

You can run `employees.mongodb.js` using `mongosh` or the VS Code MongoDB Playground extension:

```bash
mongosh < employees.mongodb.js
```
