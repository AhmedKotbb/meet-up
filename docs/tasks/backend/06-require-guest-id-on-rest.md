# Require a known guest ID on REST

## What

Protected meeting routes must reject a missing or unknown guest. After this task, the server can read `X-Guest-Id`, accept only IDs issued by `POST /api/guests`, and return `400` otherwise.

`POST /api/guests` and `GET /api/health` stay public.

## Why

[TRD 02](../../trds/02-create-meeting.md) and [TRD 03](../../trds/03-join-meeting.md) require `X-Guest-Id` on create and lookup. The check belongs in one middleware so later routes reuse it.

## How

1. Add middleware that reads `X-Guest-Id`.
2. If the header is missing, not a UUID, or not in the in-memory guest store, call `WebError.BadRequest`.
3. If the ID is known, attach it to the request and continue.
4. Apply the middleware to later meeting routes. Do not apply it to health or guest create.
5. Keep the existing error body: `statusCode`, `statusText`, `message`.

Verification:

- A protected test route, or the later create route once it exists, returns `400` with no header.
- The same route returns `400` with an unknown UUID.
- The same route continues when the header matches a guest created in this process.

Until a meeting route exists, verify the middleware with a temporary protected route, then remove that temporary route before finishing the later meeting tasks.

## Open questions

None.
