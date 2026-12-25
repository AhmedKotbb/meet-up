# Produce local media to the SFU

## What

An in-call participant publishes microphone audio, camera video, and screen share to the SFU. After this task, `media:produce` creates a mediasoup producer on that guest's send transport, and other in-call participants are told that the producer exists.

## Why

The SFU can forward only media that a participant has produced. Other participants cannot consume a track until they know its producer id.

## How

1. Handle `media:produce` on the guest's send transport:

```json
{
  "meetingCode": "abc-defg-hij",
  "transportId": "transport-id",
  "kind": "audio",
  "rtpParameters": {},
  "appData": { "source": "mic" }
}
```

2. Accept `kind` `audio` or `video`.
3. Accept `appData.source` of `mic`, `camera`, `screen-video`, or `screen-audio`.
4. Create the producer and ack `{ "ok": true, "id": "producer-id" }`.
5. Allow screen producers only for the current screen sharer. Task 25 owns that rule.
6. Store the producer on the guest's in-call media state.
7. Emit `media:new-producer` to the other in-call guests in that meeting:

```json
{
  "meetingCode": "abc-defg-hij",
  "producerId": "producer-id",
  "guestId": "uuid",
  "kind": "audio",
  "source": "mic"
}
```

8. When a producer is closed, emit `media:producer-closed` to the other in-call guests:

```json
{
  "meetingCode": "abc-defg-hij",
  "producerId": "producer-id",
  "guestId": "uuid"
}
```

9. Learning note: a producer is one incoming track on the SFU, for example this guest's microphone. The SFU can then create consumers so other participants receive that track.

Verification:

- An in-call guest can produce `mic` audio and receive a producer id.
- The same guest can produce `camera` video.
- Other in-call guests receive `media:new-producer`.
- A guest who is not in the call is rejected.
- A screen produce from a guest who is not the active sharer is rejected after task 25.

## Open questions

None.
