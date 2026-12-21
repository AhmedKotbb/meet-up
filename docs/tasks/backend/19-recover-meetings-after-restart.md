# Recover meetings after a process restart

## What

A process restart drops Socket.IO connections and in-memory presence. Meeting documents remain in MongoDB. After this task, startup reloads joinable meetings, recreates a mediasoup router for each one, resumes unused-expiry or grace timers from stored timestamps, and treats any previously `occupied` meeting as empty grace.

## Why

[TRD 06](../../trds/06-meeting-lifecycle.md) requires timer resume after restart. The agreed restart rule is also to recreate routers for joinable meetings, because a router does not survive process exit.

## How

1. On startup, after MongoDB and the mediasoup worker are ready, load meetings with status `created`, `occupied`, or `grace`.
2. Recreate a mediasoup router for each of those meetings.
3. If status was `occupied`, set `grace`, `graceStartedAt` to restart time, and `graceExpiresAt` to restart time plus 5 minutes.
4. If status is `created` and `firstCallJoinedAt` is still `null`, resume unused expiry from `unusedExpiresAt`. If that timestamp is already past, expire the meeting now.
5. If status is `grace`, resume grace from `graceExpiresAt`. If that timestamp is already past, close the meeting now.
6. Do not restore lobby or call presence. Those sockets are gone.
7. Closed and expired meetings stay closed or expired. Do not recreate routers for them.

Verification:

- Create a meeting, restart the server, and look it up. It is still joinable if unused expiry has not passed.
- Create a meeting, join the call, restart the server. Status becomes `grace`.
- Restart after `graceExpiresAt` has passed. The meeting is `closed` and lookup returns `409`.
- Restart after `unusedExpiresAt` has passed with no call join. The meeting is `expired`.

## Open questions

None.
