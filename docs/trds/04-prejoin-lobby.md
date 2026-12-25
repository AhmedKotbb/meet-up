# 04 Pre-join lobby

PRD: [04 Pre-join lobby](../prds/04-prejoin-lobby.md)

## Purpose

Collect a display name, preview and toggle camera and microphone, show the meeting link and code, and enter the call only when the user chooses Join.

## Client

Route: `/meetings/:meetingCode/lobby`

On enter:

1. Confirm the meeting is still joinable with `GET /api/meetings/:meetingCode`.
2. Connect Socket.IO with the session `guestId`.
3. Emit `lobby:join`.
4. Request camera and microphone with `getUserMedia` when the user turns a device on. Initial state is camera off and microphone muted.
5. If permission is denied, keep that device off and still allow Join.

Lobby controls:

- Display name input, required before Join
- Camera preview when the camera is on
- Camera on/off
- Microphone mute/unmute
- Copy meeting link
- Copy meeting code
- Join

Join is disabled until the display name is valid. Choosing Join emits `call:join` and, on success, navigates to `/meetings/:meetingCode/call`.

If the meeting closes or expires while the user is in the lobby, Join fails. The client shows an error and returns the user to `/join`.

Leaving the lobby page disconnects lobby presence. Lobby presence does not count as being in the call.

## Display name rules

- Trim leading and trailing whitespace
- Valid length after trim: 1 to 50 characters
- Duplicates in the same meeting are allowed

## Socket.IO

### `lobby:join`

Client payload:

```json
{
  "meetingCode": "abc-defg-hij",
  "displayName": "string"
}
```

`displayName` may be empty at first lobby entry. The server stores the guest in memory with `state: "lobby"`.

Server ack success: `{ "ok": true }`

Server ack failure: `{ "ok": false, "error": "closed" | "expired" | "not_found" | "invalid_guest" }`

### `lobby:update`

Client payload:

```json
{
  "meetingCode": "abc-defg-hij",
  "displayName": "string",
  "cameraOn": false,
  "micOn": false
}
```

Used when the user edits name or device toggles in the lobby.

### `call:join`

Specified in [05 Meeting call](./05-meeting-call.md). The lobby emits this only after the display name is valid.

### Disconnect

If a lobby socket disconnects, the server removes that guest from lobby state. Meeting occupancy does not change.

## Constraints

- Creator and joiners use the same lobby.
- Camera starts off. Microphone starts muted.
- Permission denial does not block Join.
- Lobby membership is not written to MongoDB.

## Open questions

None.
