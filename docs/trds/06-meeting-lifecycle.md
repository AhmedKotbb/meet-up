# 06 Meeting lifecycle

PRD: [06 Meeting lifecycle](../prds/06-meeting-lifecycle.md)

## Purpose

Keep meeting status, occupancy, grace, unused expiry, and permanent close or expiry in one server-owned lifecycle.

## Statuses

| Status | Meaning | Joinable |
| --- | --- | --- |
| `created` | Meeting exists. Nobody has joined the call yet | Yes, until unused expiry |
| `occupied` | At least one guest is `in_call` | Yes |
| `grace` | Call is empty after having been occupied. 5-minute timer is running | Yes |
| `closed` | Grace ended with the call still empty | No |
| `expired` | Nobody joined the call within 1 hour of create | No |

Lobby guests do not change occupancy.

## Timers

- Unused expiry: 1 hour after `createdAt`, only while `firstCallJoinedAt` is still `null`
- Grace period: 5 minutes after the last `in_call` guest leaves

Timers are owned by the server. On process start, the server loads joinable meetings from MongoDB and resumes any remaining unused-expiry or grace timer from the stored timestamps.

If the process restarts, live sockets drop. Any meeting that was `occupied` is treated as empty: set `grace`, start the 5-minute grace timer from restart time.

## Transitions

1. `POST /api/meetings` creates status `created`.
2. First successful `call:join` sets `firstCallJoinedAt`, status `occupied`, and cancels unused expiry.
3. Later `call:join` while `grace` sets status `occupied` and cancels the grace timer.
4. When the last `in_call` guest leaves, disconnects, or is dropped, set status `grace`, `graceStartedAt` now, `graceExpiresAt` now plus 5 minutes.
5. If `graceExpiresAt` is reached and the call is still empty, set status `closed` and `endedAt`.
6. If `unusedExpiresAt` is reached and `firstCallJoinedAt` is still `null`, set status `expired` and `endedAt`.
7. `closed` and `expired` are terminal. The same `meetingCode` cannot be joined again.

## Join and lookup effects

- `GET /api/meetings/:meetingCode` returns success for `created`, `occupied`, and `grace`
- The same lookup returns `409` for `closed` or `expired`
- Unknown codes return `404`
- Lobby `call:join` uses the same joinable check
- If a meeting closes or expires while a guest is in the lobby, `call:join` fails
- If a meeting closes or expires while a guest is on the ended screen, rejoin lookup fails and Rejoin is unavailable

## Persistence

Meeting documents remain in MongoDB after `closed` or `expired` so the same URL, link, and code keep failing.

Live participant state stays in memory. It is not the source of truth for closed or expired codes.

## mediasoup cleanup

When a meeting becomes `closed` or `expired`, the server closes that meeting's mediasoup router, transports, producers, and consumers.

## Constraints

- Grace period length is 5 minutes.
- Unused expiry length is 1 hour.
- People in the lobby do not keep a meeting open and do not cancel unused expiry.
- Disconnect, tab close, and crash count as leaving the call.

## Open questions

None.
