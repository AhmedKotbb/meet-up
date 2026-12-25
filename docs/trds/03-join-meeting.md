# 03 Join meeting

PRD: [03 Join meeting](../prds/03-join-meeting.md)

## Purpose

Accept a meeting by opened URL, pasted meeting URL, or pasted meeting code. A joinable meeting sends the user to the lobby. A closed, expired, invalid, or unknown value shows an error on the join screen.

## Client flows

### Open meeting URL

1. User opens `/meet/:meetingCode`.
2. Client extracts `meetingCode` from the path.
3. Client calls `GET /api/meetings/:meetingCode`.
4. If the meeting is joinable, client navigates to `/meetings/:meetingCode/lobby`.
5. If the meeting is not joinable, client navigates to `/join` and shows the error there.

Opening the URL does not skip the lobby and does not enter the call.

### Paste link or code

1. User opens `/join` from Home, or arrives there after a failed URL join.
2. User pastes a full meeting URL or a meeting code.
3. Client parses the value:
   - If it is a URL whose path is `/meet/{meetingCode}`, use that `meetingCode`
   - Otherwise treat the trimmed value as a meeting code
4. Client normalizes the code, then calls `GET /api/meetings/:meetingCode`.
5. If joinable, navigate to `/meetings/:meetingCode/lobby`.
6. If not joinable, stay on `/join`, show the error, and keep the input available for another try.

Join does not ask for a display name and does not require an account.

## API

### `GET /api/meetings/:meetingCode`

Headers: `X-Guest-Id` required.

Joinable statuses: `created`, `occupied`, `grace`.

Success `200`:

```json
{
  "statusCode": 200,
  "message": "Meeting is joinable",
  "data": {
    "meetingCode": "abc-defg-hij",
    "meetingUrl": "https://client.example/meet/abc-defg-hij",
    "status": "created"
  },
  "timestamp": "string"
}
```

Errors:

- `400` if `meetingCode` is not a valid meeting code, or `X-Guest-Id` is missing or unknown
- `404` if no meeting exists for that code
- `409` if the meeting status is `closed` or `expired`

The join screen maps `400`, `404`, and `409` to an error and lets the user try another value.

## Constraints

- Meeting codes are compared after normalization: trim, lowercase, and ignore spaces and hyphens.
- `ABC-DEFG-HIJ`, `abcdefghij`, and `abc defg hij` all mean `abc-defg-hij`.
- A pasted value that is neither a `/meet/{code}` URL nor a valid meeting code is invalid.
- Lookup does not put the guest into the lobby or the call. Lobby entry is a separate Socket.IO step in [04 Pre-join lobby](./04-prejoin-lobby.md).

## Open questions

None.
