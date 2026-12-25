# Leave the call and clean up media

## What

A participant can leave the meeting. After this task, `call:leave` marks the guest as no longer `in_call`, closes that guest's transports, producers, and consumers, updates occupancy, and broadcasts the participant list.

The ended screen is client work. The server only ends call presence and media.

## Why

Leave must free SFU resources and start grace when the call becomes empty. Other participants must see the updated list.

## How

1. Handle `call:leave` from an `in_call` guest with `{ "meetingCode": "abc-defg-hij" }`.
2. Close that guest's consumers, producers, send transport, and receive transport.
3. Emit `media:producer-closed` for each closed producer.
4. If that guest was the active screen sharer, clear `activeScreenShareGuestId`.
5. Remove the guest from in-call presence.
6. Run the occupancy function from task 17.
7. Broadcast `call:participants`.
8. Ack `{ "ok": true }`.
9. Learning note: closing the transport also stops that browser's WebRTC connection to the SFU. Other participants keep their own transports.

Verification:

- An in-call guest emits `call:leave` and receives `{ ok: true }`.
- That guest is no longer in the participant list.
- Other guests receive `media:producer-closed` for that guest's producers.
- The guest's producers can no longer be consumed.
- If that guest was the last in-call participant, meeting status becomes `grace`.

## Open questions

None.
