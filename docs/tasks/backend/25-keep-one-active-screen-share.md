# Keep one active screen share

## What

Only one person can share a screen at a time. If a second person starts sharing, the second share replaces the current share. After this task, the server owns `screen:start`, `screen:stop`, and `screen:replaced`.

## Why

[PRD 05](../../prds/05-meeting-call.md) and [TRD 05](../../trds/05-meeting-call.md) require one active share and replacement, not two simultaneous shares.

## How

1. Handle `screen:start` from an in-call guest with `{ "meetingCode": "abc-defg-hij" }`. Ack `{ "ok": true }` on success.
2. If another guest is sharing:
   - close that guest's `screen-video` and `screen-audio` producers
   - emit `media:producer-closed` for those producers
   - emit `screen:replaced` to the previous sharer with `{ "meetingCode": "abc-defg-hij" }`
   - set that guest's `sharingScreen` to `false`
3. Set `activeScreenShareGuestId` to the new sharer, in memory and on the meeting document.
4. Set the new sharer's `sharingScreen` to `true`.
5. Allow `screen-video` and `screen-audio` produce only for the active sharer.
6. Handle `screen:stop` from the current sharer with `{ "meetingCode": "abc-defg-hij" }`. Close screen producers, emit `media:producer-closed`, clear `activeScreenShareGuestId`, and ack `{ "ok": true }`.
7. Broadcast `call:participants` after start, replace, and stop.
8. Learning note: replacement is an SFU rule. The server stops forwarding the old screen producers, then accepts the new ones. Browsers do not negotiate this with each other.

Verification:

- Guest A starts sharing. `activeScreenShareGuestId` is A.
- Guest B starts sharing. A receives `screen:replaced`. `activeScreenShareGuestId` is B.
- A's screen producers are closed, and other guests receive `media:producer-closed`.
- B can stop sharing. `activeScreenShareGuestId` becomes `null`.
- A third guest who is not sharing cannot produce `screen-video`.

## Open questions

None.
