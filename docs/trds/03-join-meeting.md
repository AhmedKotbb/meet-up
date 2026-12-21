# 03 Join meeting

PRD: [03 Join meeting](../prds/03-join-meeting.md)

## Purpose

Accept a meeting by opened URL, pasted meeting URL, or pasted meeting ID. A joinable meeting sends the user to the lobby. A closed, expired, invalid, or unknown value shows an error on the join screen.

## Client flows

### Open meeting URL

1. User opens `/meet/:meetingId`.
2. Client extracts `meetingId` from the path.
3. Client calls `GET /api/meetings/:meetingId`.
4. If the meeting is joinable, client navigates to `/meetings/:meetingId/lobby`.
5. If the meeting is not joinable, client navigates to `/join` and shows the error there.

Opening the URL does not skip the lobby and does not enter the call.

### Paste link or ID

1. User opens `/join` from Home, or arrives there after a failed URL join.
2. User pastes a full meeting URL or a meeting ID.
3. Client parses the value:
   - If it is a URL whose path is `/meet/{meetingId}`, use that `meetingId`
   - Otherwise treat the trimmed value as a meeting ID
4. Client calls `GET /api/meetings/:meetingId`.
5. If joinable, navigate to `/meetings/:meetingId/lobby`.
6. If not joinable, stay on `/join`, show the error, and keep the input available for another try.

Join does not ask for a display name and does not require an account.

## API

### `GET /api/meetings/:meetingId`

Headers: `X-Guest-Id` required.

Joinable statuses: `created`, `occupied`, `grace`.

Success `200`:

```json
{
  "statusCode": 200,
  "message": "Meeting is joinable",
  "data": {
    "meetingId": "uuid",
    "meetingUrl": "https://client.example/meet/uuid",
    "status": "created"
  },
  "timestamp": "string"
}
```

Errors:

- `400` if `meetingId` is not a UUID, or `X-Guest-Id` is missing or unknown
- `404` if no meeting exists for that ID
- `409` if the meeting status is `closed` or `expired`

The join screen maps `400`, `404`, and `409` to an error and lets the user try another value.

## Constraints

- Meeting ID comparison uses the UUID string.
- A pasted value that is neither a `/meet/{uuid}` URL nor a UUID is invalid.
- Lookup does not put the guest into the lobby or the call. Lobby entry is a separate Socket.IO step in [04 Pre-join lobby](./04-prejoin-lobby.md).

## Open questions

None.
