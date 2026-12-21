# Attach Socket.IO and authenticate the guest

## What

Lobby, call, and mediasoup signaling use Socket.IO, not REST. After this task, the HTTP server also accepts Socket.IO on path `/socket.io`, allows origin `CLIENT_URL`, and rejects a handshake with a missing or unknown `guestId`.

No lobby or call events are handled yet.

## Why

[TRD 04](../../trds/04-prejoin-lobby.md) and [TRD 05](../../trds/05-meeting-call.md) need an authenticated realtime channel. REST lookup does not create presence.

## How

1. Add `socket.io` to the server.
2. Attach Socket.IO to the same HTTP server that Express uses. Do not start a second public port.
3. Set path `/socket.io` and CORS origin `CLIENT_URL`.
4. Read handshake auth `{ guestId }`.
5. Reject the connection if `guestId` is missing or not in the in-memory guest store.
6. If the same `guestId` already has a Socket.IO connection, disconnect the old connection and keep the new one.
7. Store the current `socketId` for that guest.
8. Learning note: WebRTC media does not travel on Socket.IO. Socket.IO carries control messages: join, leave, and later transport and producer signaling.

Verification:

- A Socket.IO client with a valid `guestId` connects.
- A client with no `guestId` is rejected.
- A client with an unknown `guestId` is rejected.
- A second connection with the same `guestId` succeeds, and the first connection is disconnected.

## Open questions

None.
