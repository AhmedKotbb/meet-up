# Expire meetings that nobody joins

## What

A meeting that is created and never joined expires 1 hour after create. After this task, the server owns that unused-expiry timer. When it fires and `firstCallJoinedAt` is still `null`, status becomes `expired` and `endedAt` is set.

Lobby presence does not cancel unused expiry.

## Why

[PRD 06](../../prds/06-meeting-lifecycle.md) and [TRD 06](../../trds/06-meeting-lifecycle.md) close unused links after 1 hour. Lookup must then return `409`.

## How

1. When `POST /api/meetings` succeeds, start an unused-expiry timer for `unusedExpiresAt`.
2. When the timer fires, reload the meeting. If `firstCallJoinedAt` is still `null` and status is `created`, set `status` to `expired` and `endedAt` to now.
3. If the first call join has already happened, do nothing.
4. People in the lobby do not cancel this timer.
5. After expiry, `GET /api/meetings/:meetingCode` returns `409`.
6. Close the meeting router in task 28. This task owns the status change.
7. Keep the expired document in MongoDB.

Verification:

- A new meeting stores `unusedExpiresAt` one hour after `createdAt`.
- Lookup still returns `200` before expiry.
- A lobby join does not change `unusedExpiresAt`.
- When the unused timer fires with no call join, status becomes `expired` and lookup returns `409`.
- For a local check, you may temporarily shorten the unused duration, then restore 1 hour. Do not change the product duration in committed code.

## Open questions

None.
