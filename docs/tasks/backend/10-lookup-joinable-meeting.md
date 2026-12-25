# Look up whether a meeting is joinable

## What

Join starts by checking a meeting code. After this task, `GET /api/meetings/:meetingCode` tells a known guest whether that meeting can still be joined.

This is the backend half of [TRD 03 Join meeting](../../trds/03-join-meeting.md). Parsing a pasted link on the client is out of scope. The server receives a meeting code.

## Why

The lobby must not open for a closed, expired, invalid, or unknown meeting. Lookup is also used later by rejoin.

## How

1. Add `GET /api/meetings/:meetingCode`. Require the guest middleware.
2. Normalize `meetingCode`. If it is not a valid meeting code, or `X-Guest-Id` is missing or unknown, return `400`.
3. If no document exists, return `404`.
4. If status is `created`, `occupied`, or `grace`, return `200` with `meetingCode`, `meetingUrl`, and `status`.
5. If status is `closed` or `expired`, return `409`.
6. Lookup does not put the guest into the lobby or the call.
7. Compare meeting codes after normalization.

Verification:

- Lookup of a newly created meeting returns `200` and status `created`.
- Lookup of a random valid meeting code returns `404`.
- Lookup of `not-a-code` returns `400`.
- Lookup without `X-Guest-Id` returns `400`.
- After a meeting is later marked `closed` or `expired`, lookup returns `409`.

## Open questions

None.
