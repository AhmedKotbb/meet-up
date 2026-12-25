# Consume remote media from the SFU

## What

Each participant receives other people's audio, camera, and screen share from the SFU, not from a peer-to-peer mesh. After this task, an in-call guest can consume another guest's producer and resume that consumer.

## Why

This is the receive half of the SFU. Without consume, a participant can publish media that nobody else can hear or see.

## How

1. A joining guest learns existing producers from the `call:join` ack in task 16.
2. A guest already in the call learns later producers from `media:new-producer` in task 22.
3. Handle `media:consume` on the requesting guest's receive transport:

```json
{
  "meetingCode": "abc-defg-hij",
  "transportId": "recv-transport-id",
  "producerId": "producer-id",
  "rtpCapabilities": {}
}
```

4. Create a paused consumer for the requested producer, using the requester's RTP capabilities.
5. Ack:

```json
{
  "ok": true,
  "id": "consumer-id",
  "producerId": "producer-id",
  "kind": "audio",
  "rtpParameters": {}
}
```

6. Handle `media:resume-consumer` with `{ "meetingCode": "abc-defg-hij", "consumerId": "consumer-id" }` and resume that consumer. Ack `{ "ok": true }`.
7. A guest does not consume their own producer.
8. Reject consume if the requester is not `in_call` in the same meeting.
9. When `media:producer-closed` arrives, the consumer for that producer is no longer usable.
10. Learning note: a consumer is one outgoing track from the SFU to one browser. Two watchers of the same microphone create two consumers of one producer.

Verification:

- Guest A produces microphone audio.
- Guest B receives `media:new-producer`, consumes that producer, and receives consumer parameters.
- Guest B resumes the consumer.
- A guest who joins after A is already producing can consume from the `call:join` producer list.
- Guest B cannot consume a producer from another meeting.
- Guest A cannot consume their own producer.

## Open questions

None.
