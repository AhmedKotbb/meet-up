# Reject call join when a meeting is not joinable

## What

If a meeting closes or expires while a guest is still in the lobby, Join cannot put them into that meeting. After this task, `call:join` uses the same joinable check as lookup and fails for `closed`, `expired`, unknown, or invalid meetings.

## Why

[PRD 04](../../prds/04-prejoin-lobby.md) and [PRD 06](../../prds/06-meeting-lifecycle.md) require this failure. The client then shows an error and returns the user to join. That client navigation is out of scope. The server must reject the join.

## How

1. On `call:join`, load the meeting by `meetingCode`.
2. Fail if the ID is invalid, the meeting is missing, or status is `closed` or `expired`.
3. Allow join only for `created`, `occupied`, and `grace`.
4. Do not move the guest to `in_call` on failure.
5. Ack failure with the task 16 shape: `{ "ok": false, "error": "closed" | "expired" | "not_found" | "invalid_guest" | "invalid_name" | "not_in_lobby" | "already_in_other_meeting" }`.

Verification:

- A lobby guest waits while the unused meeting is expired. `call:join` fails. The guest is not `in_call`.
- A lobby guest waits while grace ends and the meeting closes. `call:join` fails.
- `call:join` for a `grace` meeting still succeeds, because grace is joinable.

## Open questions

None.
