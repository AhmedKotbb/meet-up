# Create a meeting and its SFU router

## What

A guest can create a meeting and receive a meeting ID and meeting URL. After this task, `POST /api/meetings` creates a `meetings` document and a mediasoup router for that meeting.

This is the backend half of [TRD 02 Create meeting](../../trds/02-create-meeting.md). Showing the link on a client screen is out of scope.

## Why

Join, lobby, and the call all start from a created meeting. The router must exist before anyone can later send media through the SFU.

## How

1. Add `POST /api/meetings`. Require the guest middleware from task 06. No request body.
2. Create a UUID v4 `meetingId`.
3. Create a mediasoup router for that meeting. Use audio and video codecs supported by mediasoup for Chrome, Firefox, and Safari.
4. Insert a meeting document:
   - `status`: `created`
   - `createdAt`: now
   - `unusedExpiresAt`: now plus 1 hour
   - `firstCallJoinedAt`, `graceStartedAt`, `graceExpiresAt`, `endedAt`, `activeScreenShareGuestId`: `null`
5. If router create or document insert fails, do not leave a joinable meeting without a router. Close any router that was created, and do not keep a successful create result.
6. Return `201` with `meetingId`, `meetingUrl` `{CLIENT_URL}/meet/{meetingId}`, `status`, and `unusedExpiresAt`.
7. Errors:
   - `400` if `X-Guest-Id` is missing or unknown
   - `500` if the meeting or router cannot be created
8. Schedule unused expiry in task 15. This task only stores `unusedExpiresAt`.
9. Learning note: each meeting gets its own router so media from meeting A is never forwarded into meeting B.

Verification:

- `POST /api/meetings` with a valid `X-Guest-Id` returns `201`, a UUID, and `meetingUrl` ending in `/meet/{meetingId}`.
- The `meetings` collection contains that document with status `created`.
- The same call without `X-Guest-Id` returns `400`.
- If router create is forced to fail, the API returns `500` and lookup later cannot treat that ID as a created meeting.

## Open questions

None.
