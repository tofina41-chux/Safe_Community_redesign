# API Documentation

Base URL (development): `http://localhost:5000/api`

Responses are JSON. Errors use the shape `{ "status": "error", "message": "..." }`.

## Health check

`GET /api/health` – confirms the backend is running.

**Authentication:** none

**Success response – `200 OK`**

```json
{
  "status": "ok",
  "message": "Safe Community Kenya API is running",
  "timestamp": "2026-12-01T10:09:57.492Z"
}
```

`timestamp` is the server time in ISO 8601 format.

**Example**

```bash
curl http://localhost:5000/api/health
```

## Common errors

| Status | When | Body |
| --- | --- | --- |
| 403 | Browser request from an origin not listed in `CLIENT_ORIGIN` | `{ "status": "error", "message": "Origin not allowed by CORS: ..." }` |
| 404 | Unknown route | `{ "status": "error", "message": "Not found: GET /api/example" }` |
| 500 | Unexpected server error (message is generic in production) | `{ "status": "error", "message": "Internal server error" }` |

## Documenting future endpoints

Add every new endpoint to this file in the same change that implements it, using this template:

```text
### <Resource> – <action>
`METHOD /api/<path>`
- Purpose: one sentence
- Authentication / role required: none | admin | ...
- Path and query parameters: name, type, required?, description
- Request body: JSON example and validation rules
- Success response: status code and JSON example
- Error responses: status codes and when they occur
- Example request (curl)
```

Keep examples free of real personal data and credentials.
