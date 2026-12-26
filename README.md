# Task Manager REST API — UpStartInterns Task 02

A REST API using Node.js and Express.js. It manages tasks with GET, POST, PUT and DELETE routes, JSON input/output, validation and appropriate status codes.

## Requirements
- Node.js 18+
- npm
- Postman (for testing)

## Run locally
```bash
npm install
npm start
```
Server: `http://localhost:3000`

## Endpoints
| Method | Endpoint | Purpose | Success |
|---|---|---|---|
| GET | `/api/tasks` | Get all tasks | 200 |
| GET | `/api/tasks/:id` | Get one task | 200 |
| POST | `/api/tasks` | Create task | 201 |
| PUT | `/api/tasks/:id` | Update task | 200 |
| DELETE | `/api/tasks/:id` | Delete task | 200 |

## Example POST body
```json
{
  "title": "Learn Express",
  "completed": false
}
```
Use `Content-Type: application/json`.

## Status codes
- `200 OK`: successful GET, PUT or DELETE
- `201 Created`: task created
- `400 Bad Request`: invalid ID or request data / malformed JSON
- `404 Not Found`: task or route does not exist

## Notes
Tasks are stored in memory and reset when the server restarts. `express.json()` parses JSON request bodies.
