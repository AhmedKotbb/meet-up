# Meet Up

Meet Up is a real-time video calling web app. A guest can create a meeting or join one with a meeting URL, a pasted link, or a meeting code. People in a call can use microphone audio, camera video, and screen share. There is no sign-up or login.

## Current status

The product requirements and technical design are written. Implementation is in progress.

Working today:

- Client home screen and join screen
- Light and dark theme
- Express server with `GET /api/health`
- Backend config loading from `server/.env`
- Local MongoDB and coturn through Docker Compose

Still in progress:

- Guest sessions, meeting create and lookup
- Pre-join lobby and meeting call
- Socket.IO signaling and mediasoup media
- Meeting lifecycle: unused expiry and empty-call grace

Product behavior lives in the [PRDs](docs/prds/README.md). System design lives in the [TRDs](docs/trds/README.md). Backend work is tracked in the [backend tasks](docs/tasks/backend/README.md).

## Stack

| Layer | Choice |
| --- | --- |
| Client | React, TypeScript, Vite, React Router, Tailwind CSS |
| API server | Express, TypeScript |
| Signaling | Socket.IO |
| Media | Browser WebRTC with a self-hosted mediasoup SFU |
| NAT traversal | STUN and TURN from self-hosted coturn |
| Database | MongoDB |

Each browser sends audio, camera, and screen share to the mediasoup SFU. The SFU forwards those streams to the other people in the same meeting.

## Repository layout

```text
client/                 React app
server/                 Express API
docs/prds/              Product requirements
docs/trds/              Technical requirements
docs/tasks/             Implementation tasks
docker-compose.yml      Local MongoDB and coturn
```

## Prerequisites

- Node.js and npm
- Docker and Docker Compose

## Local setup

1. Start MongoDB and coturn:

```bash
docker compose up -d
```

2. Create the server env file from the example:

```bash
cp server/.env.example server/.env
```

Set `TURN_CREDENTIAL` in `server/.env` to the local coturn credential. The Compose file currently uses `local-only`.

3. Install and start the server:

```bash
cd server
npm install
npm run dev
```

The server listens on `http://localhost:3000`. Startup fails if a required env value is missing.

4. In another terminal, install and start the client:

```bash
cd client
npm install
npm run dev
```

The client listens on `http://localhost:5173`.

## Server environment

| Variable | Purpose | Local example |
| --- | --- | --- |
| `PORT` | HTTP port | `3000` |
| `CLIENT_URL` | Allowed client origin | `http://localhost:5173` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/meetup` |
| `STUN_URLS` | STUN server URLs | `stun:localhost:3478` |
| `TURN_URLS` | TURN server URLs | `turn:localhost:3478` |
| `TURN_USERNAME` | TURN username | `meetup` |
| `TURN_CREDENTIAL` | TURN credential | Must match the local coturn user |

Keep real secrets in `server/.env`. Commit only `server/.env.example`.

## Health check

```bash
curl http://localhost:3000/api/health
```

A running server returns the shared success shape with message `Meetup Server is running`.

## Product rules

- Guests use the app with no account.
- Display name is first required in the pre-join lobby.
- Camera starts off. Microphone starts muted.
- If camera or microphone permission is denied, the guest can still join with that device off.
- Only one person can share a screen at a time. A second share replaces the current share.
- Only people who have joined the call count as being in the meeting.
- After the last person leaves the call, a 5-minute grace period starts. The link still works during that period. If the call is still empty when grace ends, the meeting closes.
- A meeting that is created and never joined expires after 1 hour.
- There is no product limit on the number of people in a meeting.

## Docs

| Document | Contents |
| --- | --- |
| [PRDs](docs/prds/README.md) | Agreed product behavior |
| [TRDs](docs/trds/README.md) | Architecture, APIs, and data model |
| [Tasks](docs/tasks/README.md) | Implementation order and status |
