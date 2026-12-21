# Start grace when the call becomes empty

## What

When the last person leaves the call, the meeting stays joinable for 5 minutes. After this task, that last leave sets status `grace`, stores `graceStartedAt` and `graceExpiresAt`, and starts the 5-minute timer.

Closing the meeting when grace ends is task 18. Leave and disconnect are later tasks; this task owns the occupancy transition those events call.

## Why

[PRD 06](../../prds/06-meeting-lifecycle.md) keeps the link usable during grace so people can rejoin. Lobby guests do not keep the meeting open.

## How

1. Add one server function that runs whenever an `in_call` guest is removed.
2. If at least one `in_call` guest remains, keep status `occupied`.
3. If no `in_call` guest remains and `firstCallJoinedAt` is set:
   - set status `grace`
   - set `graceStartedAt` to now
   - set `graceExpiresAt` to now plus 5 minutes
   - start the grace timer
4. Lobby guests do not count. A meeting with only lobby guests and an empty call still enters grace.
5. If someone joins the call during grace, task 16 cancels this timer and sets `occupied`.
6. Lookup during grace still returns `200`.

Verification:

- Create a meeting, join the call with one guest, then remove that in-call guest.
- Status becomes `grace`.
- `graceExpiresAt` is 5 minutes after `graceStartedAt`.
- Lookup returns `200` with status `grace`.
- A lobby-only guest on an occupied meeting does not prevent grace after the last in-call guest is removed.

## Open questions

None.
