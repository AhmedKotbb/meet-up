# Persist meetings in MongoDB

## What

Meetings need a durable record. After this task, the server has a Mongoose model for the `meetings` collection with the fields in the [TRD index](../../trds/README.md). Closed and expired documents stay in MongoDB. `meetingCode` values are never reused.

No HTTP route is added in this task.

## Why

Create, lookup, unused expiry, grace, and restart recovery all need the same document shape. Defining it first keeps later tasks from inventing fields.

## How

1. Add a new Meeting model with:
   - `meetingCode`: string, unique, canonical form `abc-defg-hij`
   - `status`: `created`, `occupied`, `grace`, `closed`, or `expired`
   - `createdAt`
   - `unusedExpiresAt`
   - `firstCallJoinedAt`: date or null
   - `graceStartedAt`: date or null
   - `graceExpiresAt`: date or null
   - `endedAt`: date or null
   - `activeScreenShareGuestId`: string or null
2. Add a unique index on `meetingCode`.
3. Do not store lobby or call participants in MongoDB. Live presence stays in memory.
4. Do not delete closed or expired documents.

Verification:

- The server starts with the model loaded.
- A manually inserted meeting document can be read back from the `meetings` collection.
- A second insert with the same `meetingCode` fails.

## Open questions

None.
