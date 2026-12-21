# Create a guest session

## What

Meet Up has no accounts. The server must issue a guest ID for the current browser session. After this task, `POST /api/guests` returns a new UUID `guestId` and stores that ID in process memory.

This is the backend half of [TRD 01 Home](../../trds/01-home.md). The client will later store the ID in `sessionStorage`. That client work is out of scope here.

## Why

Create, lookup, and Socket.IO all identify the caller by this guest ID. Without it, later routes cannot tell a known guest from an unknown one.

## How

1. Add an in-memory guest store. A process restart clears it. Guest IDs are not written to MongoDB.
2. Add `POST /api/guests` with no request body.
3. On success, create a UUID, store it, and return `201` through the existing `responseHandler`:

```json
{
  "statusCode": 201,
  "message": "Guest created",
  "data": { "guestId": "uuid" },
  "timestamp": "string"
}
```

4. Follow the existing route and error-handler style in `server/src`.
5. Mount the route under `/api`. Keep `GET /api/health`.

Verification:

- `POST /api/guests` returns `201` and a UUID `guestId`.
- Two calls return two different IDs.
- Restart the server. The old ID is no longer known to the process.

## Open questions

None.
