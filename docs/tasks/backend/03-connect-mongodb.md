# Connect the server to MongoDB

## What

The server does not connect to MongoDB yet. Meeting documents will live in the `meetings` collection. After this task, process startup connects with Mongoose using `MONGODB_URI` and refuses to listen if the connection fails.

## Why

Create, lookup, and lifecycle all read and write meeting documents. A server that accepts HTTP before MongoDB is ready would create meetings that cannot be stored.

## How

1. Add `mongoose` to `server/package.json`.
2. Add a new module, for example `server/src/db/connect.ts`, that connects with `config.MONGODB_URI`.
3. In `server/src/server.ts`, connect to MongoDB before `listen`.
4. If the connection fails, log the error and exit. Do not start the HTTP server.
5. Keep `GET /api/health` unchanged.

Verification:

- With MongoDB running, the server starts and logs that it is listening.
- With MongoDB stopped, the server exits and does not listen on `PORT`.
- `GET /api/health` still succeeds after a healthy start.

## Open questions

None.
