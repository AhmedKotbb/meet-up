# Meet Up TRDs

These Technical Requirements Documents translate the [PRDs](../prds/README.md) into system architecture, data models, APIs, and constraints. They are the blueprint for implementation. Product behavior stays defined by the PRDs.

## Index

| ID | Document | PRD | Summary |
| --- | --- | --- | --- |
| 01 | [Home](./01-home.md) | [01 Home](../prds/01-home.md) | Client routes, guest session, home entry |
| 02 | [Create meeting](./02-create-meeting.md) | [02 Create meeting](../prds/02-create-meeting.md) | Create API, meeting code, meeting URL |
| 03 | [Join meeting](./03-join-meeting.md) | [03 Join meeting](../prds/03-join-meeting.md) | URL join, paste join, lookup API |
| 04 | [Pre-join lobby](./04-prejoin-lobby.md) | [04 Pre-join lobby](../prds/04-prejoin-lobby.md) | Display name, device preview, lobby presence |
| 05 | [Meeting call](./05-meeting-call.md) | [05 Meeting call](../prds/05-meeting-call.md) | mediasoup media, Socket.IO signaling, screen share |
| 06 | [Meeting lifecycle](./06-meeting-lifecycle.md) | [06 Meeting lifecycle](../prds/06-meeting-lifecycle.md) | Occupancy, 5-minute grace, 1-hour unused expiry |

## Current system

The repository currently contains:

- `client/`: React, TypeScript, and Vite
- `server/`: Express, TypeScript, Helmet, CORS, and `GET /api/health`

No meeting, media, Socket.IO, or database code exists yet.

## Architecture

```text
Browser
  React + React Router
  Socket.IO client
  mediasoup-client
  getUserMedia / getDisplayMedia
        |  HTTPS REST
        |  Socket.IO
        |  WebRTC
        v
Express server
  REST: guest, meeting create, meeting lookup
  Socket.IO: lobby, call, signaling, presence
  mediasoup workers and per-meeting routers
  lifecycle timers
        |
        +--> MongoDB via Mongoose
        +--> coturn for STUN and TURN
```

Media path: each browser sends audio, camera, and screen share to the mediasoup SFU. The SFU forwards those streams to the other participants in the same meeting. Clients do not form a peer-to-peer mesh.

Signaling path: Socket.IO carries lobby and call presence, mediasoup transport and producer signaling, participant list updates, and screen-share replacement.

## Agreed stack

| Layer | Choice |
| --- | --- |
| Client | Existing React + TypeScript + Vite app, plus React Router |
| API server | Existing Express + TypeScript app |
| Signaling | Socket.IO |
| Media | Browser WebRTC with self-hosted mediasoup SFU |
| NAT traversal | STUN plus TURN, provided by self-hosted coturn |
| Database | MongoDB |
| Data access | Mongoose |
| Meeting code | 10 lowercase letters, stored and shown as `abc-defg-hij` |
| Meeting URL | `{CLIENT_URL}/meet/{meetingCode}` |
| Guest identity | Server-issued guest ID stored in the browser for that session |
| Browsers | Latest Chrome, Firefox, and Safari |

## Shared data model

### Meeting document

Collection: `meetings`

| Field | Type | Notes |
| --- | --- | --- |
| `meetingCode` | string | Unique public code in the form `abc-defg-hij`. Used in the URL, link, and code join paths |
| `status` | string | `created`, `occupied`, `grace`, `closed`, or `expired` |
| `createdAt` | date | Set on create |
| `unusedExpiresAt` | date | `createdAt` plus 1 hour |
| `firstCallJoinedAt` | date or null | Set when the first person joins the call |
| `graceStartedAt` | date or null | Set when the call becomes empty after having been occupied |
| `graceExpiresAt` | date or null | `graceStartedAt` plus 5 minutes |
| `endedAt` | date or null | Set when the meeting becomes `closed` or `expired` |
| `activeScreenShareGuestId` | string or null | Current screen sharer, if any |

Closed and expired meeting documents stay in MongoDB. Their `meetingCode` values are not reused.

### Live participant state

Lobby and call presence live in server memory, not MongoDB. A process restart drops Socket.IO connections. Disconnect counts as leaving the call.

| Field | Type | Notes |
| --- | --- | --- |
| `guestId` | string | Server-issued guest ID |
| `meetingCode` | string | Meeting code |
| `displayName` | string | Trimmed, 1 to 50 characters |
| `state` | string | `lobby` or `in_call` |
| `socketId` | string | Current Socket.IO connection |
| `cameraOn` | boolean | Default `false` |
| `micOn` | boolean | Default `false` |
| `sharingScreen` | boolean | Default `false` |

Only `in_call` participants count toward occupancy and appear in the meeting participant list.

### Guest session

| Field | Type | Notes |
| --- | --- | --- |
| `guestId` | string | UUID issued by `POST /api/guests` |
| Storage | `sessionStorage` | Browser session only |

There is no sign-up, login, password, or account record.

## Shared HTTP conventions

Existing success responses use `responseHandler`:

```json
{
  "statusCode": 200,
  "message": "string",
  "data": {},
  "timestamp": "string"
}
```

Existing error responses use the current error handler shape:

```json
{
  "statusCode": 400,
  "statusText": "Bad Request",
  "message": "string"
}
```

Authenticated guest requests send header `X-Guest-Id`.

REST routes stay under `/api`. The existing health route remains `GET /api/health`.

## Shared Socket.IO conventions

- Path: `/socket.io`
- CORS origin: `CLIENT_URL`
- Handshake auth: `{ guestId }`
- A missing or unknown `guestId` is rejected

Event names and payloads are specified in the feature TRDs.

## Shared client routes

| Path | Screen |
| --- | --- |
| `/` | Home |
| `/join` | Paste a meeting link or meeting code |
| `/meetings/:meetingCode/created` | Show the new meeting link and code |
| `/meet/:meetingCode` | Open meeting URL and start join |
| `/meetings/:meetingCode/lobby` | Pre-join lobby |
| `/meetings/:meetingCode/call` | Meeting call |
| `/meetings/:meetingCode/ended` | Meeting ended |

## Configuration

The server already reads `PORT` and `CLIENT_URL`. Implementation also needs:

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string |
| `MEDIASOUP_LISTEN_IP` | mediasoup listen IP |
| `MEDIASOUP_ANNOUNCED_IP` | Public IP announced to browsers |
| `STUN_URLS` | STUN server URLs |
| `TURN_URLS` | TURN server URLs |
| `TURN_USERNAME` | TURN username |
| `TURN_CREDENTIAL` | TURN credential |

## Constraints

- No product limit on participants. Capacity is limited only by the deployed SFU, TURN, and server resources.
- Camera and microphone require a browser media permission prompt.
- Screen share uses `getDisplayMedia`. Shared tab or system audio is included only when the browser provides it.
- Display name: required, trimmed, 1 to 50 characters. Duplicates in one meeting are allowed.
- Grace period: 5 minutes.
- Unused-meeting expiry: 1 hour after create if nobody has joined the call.
- Lobby presence does not keep a meeting open.
- Latest Chrome, Firefox, and Safari.

## Open questions

1. Is HTTPS required in every environment, including local development, or is HTTP allowed on localhost? Camera and microphone need a secure context in browsers.
