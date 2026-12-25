# Keep live presence in server memory

## What

Lobby and call presence live in server memory, not MongoDB. After this task, the server has one in-memory participant store with the fields in the [TRD index](../../trds/README.md).

No Socket.IO event writes to this store yet.

## Why

Occupancy, participant lists, and disconnect handling all need one place to answer: who is in the lobby, and who is in the call.

## How

1. Add an in-memory participant store keyed so a guest can be found by `guestId` and listed by `meetingCode`.
2. Each record stores:
   - `guestId`
   - `meetingCode`
   - `displayName`
   - `state`: `lobby` or `in_call`
   - `socketId`
   - `cameraOn` default `false`
   - `micOn` default `false`
   - `sharingScreen` default `false`
3. Provide helpers to add, update, remove, list lobby guests, and list `in_call` guests.
4. Only `in_call` guests count toward occupancy.
5. A process restart clears this store.

Verification:

- A unit-level or temporary debug check can add a lobby guest and an in-call guest for the same meeting.
- Listing in-call guests returns only the in-call record.
- Removing a guest deletes that record.
- Restarting the server clears the store.

Remove any temporary debug route before finishing later lobby tasks.

## Open questions

None.
