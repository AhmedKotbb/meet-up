# Close a meeting after grace ends

## What

If the call is still empty when the 5-minute grace period ends, the meeting closes and cannot be joined again. After this task, the grace timer sets status `closed` and `endedAt`.

## Why

The product closes the link after grace. The same meeting code must keep failing lookup.

## How

1. When the grace timer fires, reload the meeting.
2. If status is still `grace` and no guest is `in_call`, set `status` to `closed` and `endedAt` to now.
3. If someone joined the call during grace, do nothing.
4. After close, `GET /api/meetings/:meetingCode` returns `409`.
5. `closed` is terminal. Do not reuse the `meetingCode`.
6. Keep the closed document in MongoDB.
7. Close mediasoup resources in task 28.

Verification:

- Put a meeting into `grace`, leave the call empty, and let the grace timer fire.
- Status becomes `closed`.
- Lookup returns `409`.
- `lobby:join` and `call:join` fail for that meeting.
- For a local check, you may temporarily shorten grace, then restore 5 minutes. Do not change the product duration in committed code.

## Open questions

None.
