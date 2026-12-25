# Close SFU resources when a meeting ends

## What

When a meeting becomes `closed` or `expired`, the server must close that meeting's mediasoup router, transports, producers, and consumers. After this task, terminal meetings do not keep SFU resources.

## Why

[TRD 06](../../trds/06-meeting-lifecycle.md) requires mediasoup cleanup on close or expiry. Leaving routers open would leak worker resources after the link is dead.

## How

1. When unused expiry sets `expired`, close that meeting's router and every transport, producer, and consumer under it.
2. When grace expiry sets `closed`, do the same cleanup.
3. Remove the in-memory router handle for that `meetingCode`.
4. Drop any remaining lobby presence for that meeting.
5. Keep the MongoDB document.
6. Learning note: closing the router is the SFU equivalent of ending the room. Later join attempts fail at lookup and at `call:join`, and there is no router left to produce to.

Verification:

- Expire an unused meeting. The meeting router is closed.
- Close a meeting after grace. The meeting router is closed.
- Lookup returns `409`.
- A later `media:create-transport` for that meeting fails because the meeting is not joinable.

## Open questions

None.
