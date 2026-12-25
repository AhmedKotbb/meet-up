# Join and leave the pre-join lobby

## What

After lookup succeeds, a guest enters the lobby over Socket.IO. After this task, `lobby:join` stores the guest as `lobby`, and a lobby disconnect removes that presence. Lobby presence does not change meeting occupancy or status.

This is the backend half of [TRD 04 Pre-join lobby](../../trds/04-prejoin-lobby.md). Camera preview is client-only.

## Why

The product requires a lobby before the call. The server must know who is waiting, without treating them as in the meeting.

## How

1. Handle `lobby:join` with payload `{ meetingCode, displayName }`.
2. `displayName` may be empty at first lobby entry.
3. If the guest ID is invalid, ack `{ ok: false, error: "invalid_guest" }`.
4. If the meeting does not exist, ack `{ ok: false, error: "not_found" }`.
5. If status is `closed`, ack `{ ok: false, error: "closed" }`.
6. If status is `expired`, ack `{ ok: false, error: "expired" }`.
7. If this `guestId` is already in the lobby or call of a different meeting, ack `{ ok: false, error: "already_in_other_meeting" }`. The guest must leave the first meeting first.
8. If the meeting is joinable, store the guest with `state: "lobby"` and ack `{ ok: true }`.
9. If that guest already has a lobby record for the same meeting, update `socketId` and `displayName`.
10. On disconnect of a lobby socket, remove that guest from lobby state. Do not change meeting status.
11. Do not write lobby membership to MongoDB.
12. Learning note: lobby presence is signaling only. No mediasoup transport is created in the lobby.

Verification:

- A connected guest can `lobby:join` a created meeting and receive `{ ok: true }`.
- The in-memory store shows that guest as `lobby`.
- Meeting status stays `created`.
- `lobby:join` for an unknown meeting returns `not_found`.
- Disconnect removes the lobby record.
- Lookup still returns `200` after the lobby guest disconnects.
- If the guest is already in another meeting, `lobby:join` for a second meeting is rejected.

## Open questions

None.
