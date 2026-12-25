# Create and connect WebRTC transports

## What

Each in-call participant uses one send transport and one receive transport to the meeting router. After this task, the server can create those transports and connect them with the client's DTLS parameters.

No producer or consumer is created yet.

## Why

mediasoup does not accept microphone, camera, or screen media until a WebRTC transport exists and DTLS is connected.

## How

1. Handle `media:create-transport` for an in-call guest:

```json
{ "meetingCode": "abc-defg-hij", "direction": "send" }
```

`direction` is `send` or `recv`.

2. Create a WebRtcTransport on that meeting's router.
3. Use `MEDIASOUP_LISTEN_IP` and `MEDIASOUP_ANNOUNCED_IP`.
4. Ack:

```json
{
  "ok": true,
  "id": "transport-id",
  "iceParameters": {},
  "iceCandidates": [],
  "dtlsParameters": {}
}
```

5. Keep one send transport and one receive transport per in-call guest.
6. Handle `media:connect-transport`:

```json
{
  "meetingCode": "abc-defg-hij",
  "transportId": "transport-id",
  "dtlsParameters": {}
}
```

7. Call `transport.connect` and ack `{ "ok": true }`.
8. Reject these events if the guest is not `in_call`.
9. Learning note: a transport is the WebRTC connection between one browser and the SFU. ICE finds the path. DTLS encrypts it. Send and receive are separate so publishing and watching can start independently.

Verification:

- An in-call guest can create a send transport and a receive transport.
- Each create ack includes `id`, `iceParameters`, `iceCandidates`, and `dtlsParameters`.
- `media:connect-transport` succeeds with valid DTLS parameters.
- A lobby guest is rejected.

## Open questions

None.
