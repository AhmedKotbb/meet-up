# Broadcast in-call media state

## What

Participants can mute, unmute, turn camera on, and turn camera off during the call. After this task, `call:media-state` updates that guest's `cameraOn` and `micOn`, pauses or resumes the matching producer, and broadcasts the current in-call participant list.

## Why

[TRD 05](../../trds/05-meeting-call.md) uses this event so the participant list and tiles can show who is muted or camera-off. Pausing the producer stops forwarding that track without destroying it.

## How

1. Handle `call:media-state` with `{ meetingCode, cameraOn, micOn }` from an `in_call` guest.
2. Update that guest's in-memory `cameraOn` and `micOn`.
3. If `micOn` is `false` and a `mic` producer exists, pause it. If `micOn` is `true`, resume it.
4. If `cameraOn` is `false` and a `camera` producer exists, pause it. If `cameraOn` is `true`, resume it.
5. Ack `{ "ok": true }` to the sender. Ack `{ "ok": false, "error": "not_in_call" }` if the guest is not in the call.
6. Broadcast `call:participants` to in-call guests in the meeting:

```json
{
  "meetingCode": "abc-defg-hij",
  "participants": [
    {
      "guestId": "uuid",
      "displayName": "string",
      "cameraOn": false,
      "micOn": false,
      "sharingScreen": false
    }
  ]
}
```

7. Duplicate display names are allowed. The list still includes each participant.
8. Do not include lobby guests.
9. Learning note: pause keeps the producer and its consumers in place. Resume starts forwarding again. Close would force a new produce and new consume.

Verification:

- An in-call guest emits `call:media-state` with `micOn: true` and receives `{ ok: true }`.
- Other in-call guests receive `call:participants` with that guest's `micOn` true.
- Setting `micOn` to `false` pauses the mic producer.
- Setting `micOn` back to `true` resumes it.
- A lobby guest does not appear in the list.

## Open questions

None.
