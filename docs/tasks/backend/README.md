# Backend tasks

These tasks implement the Meet Up backend from the [TRDs](../../trds/README.md). Follow them in order. Each task has one outcome you can verify before starting the next.

The current server is Express, TypeScript, Helmet, CORS, and `GET /api/health`. There is no guest, meeting, Socket.IO, mediasoup, or MongoDB code yet.

Client screens are out of scope here. Verify with `curl` and a Socket.IO client.

## Planning decisions

- Task files live in `docs/tasks/backend/` and are written in English.
- Each task includes implementation steps and short WebRTC or SFU notes where they help.
- HTTP is allowed on localhost. HTTPS is required in other environments.
- Local MongoDB stays in Docker Compose. coturn is added to the same Compose file.
- Local coturn uses image `coturn/coturn`, UDP and TCP `3478`, realm `meetup.local`, and username `meetup`. The credential stays in `.env`.
- After a process restart, the server recreates a mediasoup router for each joinable meeting.
- If meeting create cannot also create a mediasoup router, the server does not keep a joinable meeting.
- A second Socket.IO connection with the same `guestId` replaces the old connection.
- A guest who is already in one meeting cannot enter the lobby or call of another meeting until they leave the first.
- Local mediasoup uses 1 worker and RTC ports `40000` to `40100`.
- `lobby:update` and `call:media-state` ack the sender.
- Other participants learn about new and closed producers through `media:new-producer` and `media:producer-closed`. A joining guest also receives the current producer list on `call:join`.
- Turning camera or microphone off pauses the matching producer. Turning it back on resumes that producer.
- Backend verification is manual.

## Index

| ID | Task | Status |
| --- | --- | --- |
| 01 | [Load backend configuration](./01-load-backend-config.md) | Ready |
| 02 | [Run MongoDB and coturn locally](./02-run-mongodb-and-coturn.md) | Ready |
| 03 | [Connect the server to MongoDB](./03-connect-mongodb.md) | Ready |
| 04 | [Restrict CORS to the client origin](./04-restrict-cors-to-client-url.md) | Ready |
| 05 | [Create a guest session](./05-create-guest-session.md) | Ready |
| 06 | [Require a known guest ID on REST](./06-require-guest-id-on-rest.md) | Ready |
| 07 | [Persist meetings in MongoDB](./07-persist-meetings-in-mongodb.md) | Ready |
| 08 | [Start the mediasoup worker](./08-start-mediasoup-worker.md) | Ready |
| 09 | [Create a meeting and its SFU router](./09-create-meeting-and-router.md) | Ready |
| 10 | [Look up whether a meeting is joinable](./10-lookup-joinable-meeting.md) | Ready |
| 11 | [Attach Socket.IO and authenticate the guest](./11-attach-socketio-and-authenticate-guest.md) | Ready |
| 12 | [Keep live presence in server memory](./12-keep-live-presence-in-memory.md) | Ready |
| 13 | [Join and leave the pre-join lobby](./13-join-and-leave-lobby.md) | Ready |
| 14 | [Update lobby name and device state](./14-update-lobby-state.md) | Ready |
| 15 | [Expire meetings that nobody joins](./15-expire-unused-meetings.md) | Ready |
| 16 | [Join the call from the lobby](./16-join-call-from-lobby.md) | Ready |
| 17 | [Start grace when the call becomes empty](./17-start-grace-when-call-empty.md) | Ready |
| 18 | [Close a meeting after grace ends](./18-close-meeting-after-grace.md) | Ready |
| 19 | [Recover meetings after a process restart](./19-recover-meetings-after-restart.md) | Ready |
| 20 | [Return RTP capabilities and ICE servers](./20-return-rtp-capabilities-and-ice.md) | Ready |
| 21 | [Create and connect WebRTC transports](./21-create-and-connect-webrtc-transports.md) | Ready |
| 22 | [Produce local media to the SFU](./22-produce-local-media-to-sfu.md) | Ready |
| 23 | [Consume remote media from the SFU](./23-consume-remote-media-from-sfu.md) | Ready |
| 24 | [Broadcast in-call media state](./24-broadcast-call-media-state.md) | Ready |
| 25 | [Keep one active screen share](./25-keep-one-active-screen-share.md) | Ready |
| 26 | [Leave the call and clean up media](./26-leave-call-and-cleanup-media.md) | Ready |
| 27 | [Treat socket disconnect as leave](./27-treat-disconnect-as-leave.md) | Ready |
| 28 | [Close SFU resources when a meeting ends](./28-close-sfu-resources-when-meeting-ends.md) | Ready |
| 29 | [Reject call join when a meeting is not joinable](./29-reject-call-join-when-not-joinable.md) | Ready |

## Suggested build order

1. Config, local MongoDB, coturn, and guest identity: 01 to 06
2. Meeting records and the SFU worker: 07 to 10
3. Signaling and lobby presence: 11 to 14
4. Lifecycle timers: 15, then 17 to 19 after call join exists
5. Call join, media, screen share, and leave: 16 and 20 to 29

Task 16 is the first call-join step. Tasks 17 to 19 need that occupancy change.

## Open questions

None.
