# Return RTP capabilities and ICE servers

## What

Before a browser can send or receive media through mediasoup, it needs the router RTP capabilities and ICE servers. After this task, an in-call guest can obtain those values from the `call:join` ack and again from `media:rtp-capabilities`.

This is the first SFU signaling step after call join.

## Why

`mediasoup-client` loads the Device with router RTP capabilities. ICE uses STUN and TURN from coturn so the browser can reach the SFU.

## How

1. On successful `call:join`, return `rtpCapabilities` and `iceServers` as specified in task 16.
2. Handle `media:rtp-capabilities` with `{ "meetingCode": "abc-defg-hij" }` for an in-call guest who needs those values again.
3. Ack `{ "ok": true, "rtpCapabilities": {}, "iceServers": [] }`.
4. Build ICE servers from `STUN_URLS`, `TURN_URLS`, `TURN_USERNAME`, and `TURN_CREDENTIAL`.
5. Reject media signaling from a guest who is not `in_call` in that meeting with `{ "ok": false, "error": "not_in_call" }`.
6. Learning note: RTP capabilities describe codecs the router can route, such as Opus audio and VP8 video. ICE servers tell the browser how to find a network path to the SFU. Neither step sends media yet.

Verification:

- After `call:join`, the guest receives RTP capabilities that include audio and video codecs.
- The same guest receives at least one STUN URL and one TURN URL from config.
- `media:rtp-capabilities` returns the same router capabilities.
- A lobby guest cannot fetch call media capabilities.

## Open questions

None.
