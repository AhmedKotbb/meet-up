# 02 Create meeting

PRD: [02 Create meeting](../prds/02-create-meeting.md)

## Purpose

Create a meeting record, return a meeting code and meeting URL, show those values to the creator, then send the creator to the lobby.

## Flow

1. Guest on `/` chooses Create meeting.
2. Client calls `POST /api/meetings` with `X-Guest-Id`.
3. Server creates a `meetings` document with a new `meetingCode`, status `created`, and `unusedExpiresAt` one hour later.
4. Server creates a mediasoup router for that meeting.
5. Client navigates to `/meetings/:meetingCode/created`.
6. That screen shows the meeting code and meeting URL `{CLIENT_URL}/meet/{meetingCode}` and lets the creator copy both.
7. Creator continues to `/meetings/:meetingCode/lobby`.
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
    "meetingCode": "abc-defg-hij",
    "meetingUrl": "https://client.example/meet/abc-defg-hij",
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

- `meetingCode`: unique code in the form `abc-defg-hij`
- `status`: `created`
- `createdAt`: now
- `unusedExpiresAt`: now plus 1 hour
- `firstCallJoinedAt`: `null`
- `graceStartedAt`: `null`
- `graceExpiresAt`: `null`
- `endedAt`: `null`
- `activeScreenShareGuestId`: `null`

A created meeting is joinable until it expires. See [06 Meeting lifecycle](./06-meeting-lifecycle.md).

## Meeting code

- The server generates 10 random lowercase letters and stores them as `abc-defg-hij`.
- `meetingCode` is unique. If insert hits that unique index, the server generates another code and retries.
- Closed and expired codes are never reused.

## Constraints

- Create does not require a display name. Display name is collected in the lobby.
- Create does not require an account.
- Meeting URL format is `{CLIENT_URL}/meet/{meetingCode}`.

## Open questions

None.
