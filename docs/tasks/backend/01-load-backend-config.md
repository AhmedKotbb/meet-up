# Load backend configuration

## What

The server currently reads only `PORT` and `CLIENT_URL`. Meeting create, MongoDB, mediasoup, STUN, and TURN all need more configuration. After this task, the server loads every backend variable named in the [TRD index](../../trds/README.md), plus the agreed local mediasoup worker and RTC port values.

Guests and later meeting APIs cannot start until this config exists.

## Why

Create, lookup, lifecycle, and media all depend on these values. Loading them in one place keeps later tasks from reading `process.env` ad hoc.

## How

1. Extend `server/src/config/env.ts` so `config` includes:
   - `PORT`
   - `CLIENT_URL`
   - `MONGODB_URI`
   - `MEDIASOUP_LISTEN_IP`
   - `MEDIASOUP_ANNOUNCED_IP`
   - `MEDIASOUP_RTC_MIN_PORT` default `40000`
   - `MEDIASOUP_RTC_MAX_PORT` default `40100`
   - `MEDIASOUP_NUM_WORKERS` default `1`
   - `STUN_URLS`
   - `TURN_URLS`
   - `TURN_USERNAME`
   - `TURN_CREDENTIAL`
2. Keep the existing `PORT` and `CLIENT_URL` defaults.
3. Fail startup if a required value is missing. Do not invent MongoDB, mediasoup, STUN, or TURN values in code.
4. Update `server/.env.example` with every variable. Use local placeholders only. Do not commit real secrets.
5. Local HTTP remains allowed. `CLIENT_URL` stays `http://localhost:5173` in the example file.
6. Learning note: mediasoup needs a listen IP for the server socket and an announced IP that browsers can reach. STUN and TURN URLs are later given to the browser so WebRTC can find a path through NAT.

Verification:

- Start the server with a complete `.env`. Startup succeeds.
- Remove `MONGODB_URI` and start again. Startup fails with a clear missing-config error.
- Confirm `GET /api/health` still returns the existing success shape.

## Open questions

None.
