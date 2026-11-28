# Richardson Maturity Model - Task Management API

Evaluated API: `task-manager-api` (Express + MongoDB). Endpoints: `/tasks`, `/tasks/:id`, `/api/auth/*`.

| Level | Criterion | Does your API satisfy this? | Evidence |
|---|---|---|---|
| 0 | One endpoint, one verb (POST tunnelling, "swamp of POX") | Passed beyond it | The API exposes many URLs and several HTTP verbs, not a single RPC endpoint |
| 1 | Separate URIs per resource | Yes | `/tasks` (collection) and `/tasks/:id` (single task) identify resources |
| 2 | Correct HTTP verbs and meaningful status codes | Yes | `GET` read, `POST` create (201), `PUT` update, `DELETE` remove; 400 validation, 401 auth, 404 missing, 415 wrong content type, 500 server error. See `src/routes/tasks.js` |
| 3 | Hypermedia controls (HATEOAS) | No | Responses do not contain `_links`; clients must know URLs in advance |

**Result: Level 2.**

## Fixes made to reach Level 2
- Added correct status codes everywhere (201 on create, 404 on missing task, 400 on invalid id or body).
- Added `validateId` and `validateTask` middleware so bad input never reaches the database.
- Added a JSON 404 handler and a global error handler (no stack traces sent to clients).
- Used `PUT` for updates and `DELETE` for removal instead of overloading `POST`.

## HATEOAS awareness (Level 3 - design only, not implemented)
Two links I would add to each task response:

```json
{
  "id": "123",
  "title": "Task A",
  "_links": {
    "self": "/tasks/123",
    "delete": "/tasks/123"
  }
}
```

The collection response would also carry `"_links": { "self": "/tasks", "create": "/tasks" }`.

## Why most production APIs stop at Level 2
Level 2 gives most of the value (clear resources, standard verbs, predictable status codes) at low cost. Level 3 needs extra response payload, link-building logic and clients that actually follow links; most clients (mobile apps, React front ends) hard-code the URLs anyway, so the extra complexity rarely pays off. Level 3 is mostly useful for public, long-lived APIs where the server must evolve URLs without breaking clients.
