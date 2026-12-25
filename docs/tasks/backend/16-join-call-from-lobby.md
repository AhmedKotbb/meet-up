# Join the call from the lobby

## What

Choosing Join in the lobby moves a guest from `lobby` to `in_call`. After this task, `call:join` performs that move, rejects a closed or expired meeting, and applies the first occupancy change.

Media transports are not created in this task. Those start in tasks 20 to 23.

## Why

Only people in the call count as being in the meeting. The first successful `call:join` is what makes a meeting `occupied` and cancels unused expiry.

## How

1. Handle `call:join` with `{ meetingCode, displayName, cameraOn, micOn }` only from a guest who is already `lobby` in that meeting.
2. Trim `displayName`. Reject the join if the trimmed length is not 1 to 50.
3. Reject if the meeting is `closed` or `expired`. Task 29 covers the full not-joinable cases.
4. Reject if this `guestId` is already in the lobby or call of a different meeting.
5. Move the guest to `state: "in_call"`. Store `displayName`, `cameraOn`, and `micOn` from the payload.
6. On the first successful call join:
   - set `firstCallJoinedAt`
   - set status `occupied`
   - cancel unused expiry
7. If status is `grace`, set status `occupied` and cancel the grace timer.
8. Ack success with router RTP capabilities, ICE servers, the current in-call participant list, and the producers that already exist in the meeting:

```json
{
  "ok": true,
  "rtpCapabilities": {},
  "iceServers": [
    { "urls": "stun:localhost:3478" },
    {
      "urls": "turn:localhost:3478",
      "username": "meetup",
      "credential": "local-only"
    }
  ],
  "participants": [],
  "producers": []
}
```

Each `producers` item is `{ "producerId", "guestId", "kind", "source" }`. A guest who joins later needs this list to consume tracks that are already published.

9. Ack failure with `{ "ok": false, "error": "closed" | "expired" | "not_found" | "invalid_guest" | "invalid_name" | "not_in_lobby" | "already_in_other_meeting" }`.
10. Broadcast `call:participants` to in-call guests in that meeting.
11. Learning note: call join is still signaling. The guest is now allowed to create WebRTC transports to the meeting router.

Verification:

- A lobby guest with a valid display name can `call:join` and receive `{ ok: true }` plus RTP capabilities and ICE servers.
- Presence becomes `in_call`.
- The first join changes meeting status from `created` to `occupied`.
- Lookup still returns `200`.
- An empty or 51-character display name is rejected.
- A second guest joining during `grace` returns the meeting to `occupied`.
- A guest already in another meeting is rejected.

## Open questions

None.
