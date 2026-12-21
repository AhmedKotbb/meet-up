# Run MongoDB and coturn locally

## What

The backend needs MongoDB for meeting documents and coturn for STUN and TURN. `docker-compose.yml` already starts MongoDB 7 on port `27017`. coturn is not in Compose yet.

After this task, one Compose command starts both services for local backend work.

## Why

Meeting persistence and WebRTC NAT traversal cannot be verified until these services are running. The TRD chooses self-hosted MongoDB and self-hosted coturn.

## How

1. Keep the existing `mongodb` service in `docker-compose.yml`.
2. Add a `coturn` service to the same file with:
   - Image: `coturn/coturn`
   - Listener: UDP and TCP `3478`
   - Realm: `meetup.local`
   - Username: `meetup`
   - Credential: a local-only value stored in `.env`, not committed
3. Point the server env vars at those local services:
   - `MONGODB_URI=mongodb://localhost:27017/meetup`
   - `STUN_URLS=stun:localhost:3478`
   - `TURN_URLS=turn:localhost:3478`
   - `TURN_USERNAME=meetup`
   - `TURN_CREDENTIAL` matching the local coturn credential
4. Update `server/.env.example` with those STUN and TURN keys. Leave the credential as a placeholder.
5. Learning note: STUN helps a browser discover its public address. TURN relays media when a direct path to the SFU fails. mediasoup is the SFU. coturn is not the SFU.

Verification:

- `docker compose up -d` starts MongoDB and coturn.
- MongoDB accepts a connection on `localhost:27017`.
- coturn is listening on UDP and TCP `3478`.

## Open questions

None.
