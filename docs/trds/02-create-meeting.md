# 02 Create meeting

PRD: [02 Create meeting](../prds/02-create-meeting.md)

## Purpose

Create a meeting record, return a UUID meeting ID and meeting URL, show those values to the creator, then send the creator to the lobby.

## Flow

1. Guest on `/` chooses Create meeting.
2. Client calls `POST /api/meetings` with `X-Guest-Id`.
3. Server creates a `meetings` document with a new UUID `meetingId`, status `created`, and `unusedExpiresAt` one hour later.
4. Server creates a mediasoup router for that meeting.
5. Client navigates to `/meetings/:meetingId/created`.
6. That screen shows the meeting ID and meeting URL `{CLIENT_URL}/meet/{meetingId}` and lets the creator copy both.
7. Creator continues to `/meetings/:meetingId/lobby`.
8. The creator does not enter the call until Join is chosen in the lobby.

Copying the link does not add anyone else to the meeting.

## API

### `POST /api/meetings`

Headers: `X-Guest-Id` required.

Request body: none.

Success `201`:

```json
{
  "statusCode": 201,
  "message": "Meeting created",
  "data": {
    "meetingId": "uuid",
    "meetingUrl": "https://client.example/meet/uuid",
    "status": "created",
    "unusedExpiresAt": "ISO-8601"
  },
  "timestamp": "string"
}
```

Errors:

- `400` if `X-Guest-Id` is missing or unknown
- `500` if the meeting or mediasoup router cannot be created

## Data

New meeting document:

- `meetingId`: UUID v4
- `status`: `created`
- `createdAt`: now
- `unusedExpiresAt`: now plus 1 hour
- `firstCallJoinedAt`: `null`
- `graceStartedAt`: `null`
- `graceExpiresAt`: `null`
- `endedAt`: `null`
- `activeScreenShareGuestId`: `null`

A created meeting is joinable until it expires. See [06 Meeting lifecycle](./06-meeting-lifecycle.md).

## Constraints

- Create does not require a display name. Display name is collected in the lobby.
- Create does not require an account.
- Meeting URL format is `{CLIENT_URL}/meet/{meetingId}`.

## Open questions

None.
