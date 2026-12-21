# Start the mediasoup worker

## What

Meet Up uses a self-hosted mediasoup SFU. Clients do not form a peer-to-peer mesh. After this task, server startup creates the agreed local mediasoup worker and keeps it ready to host one router per meeting.

No meeting router is created in this task.

## Why

[TRD 02](../../trds/02-create-meeting.md) creates a mediasoup router when a meeting is created. That cannot happen until a worker is running.

## How

1. Add `mediasoup` to `server/package.json`.
2. On server startup, after config load, create `MEDIASOUP_NUM_WORKERS` workers. Local development uses `1`.
3. Configure each worker with:
   - RTC port range `40000` to `40100`
   - the rest of the mediasoup worker settings required by the installed mediasoup version
4. If worker create fails, do not start listening.
5. Keep a small module that later tasks can use to create a router on this worker.
6. Learning note: a mediasoup worker is a separate process that owns the low-level WebRTC sockets. A router is the meeting room inside that worker. Participants send media to the router. The router forwards it. That is the SFU.

Verification:

- Server startup logs that the mediasoup worker is ready.
- `GET /api/health` still succeeds.
- If the RTC port range is invalid, startup fails.

## Open questions

None.
