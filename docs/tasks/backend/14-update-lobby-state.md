# Update lobby name and device state

## What

In the lobby, a guest can edit the display name and toggle camera and microphone. After this task, `lobby:update` stores those values on the in-memory lobby record.

Join-to-call still happens in a later task. Display name is required only when joining the call.

## Why

[TRD 04](../../trds/04-prejoin-lobby.md) uses `lobby:update` when the user edits name or device toggles. The call must start from that stored lobby state.

## How

1. Handle `lobby:update` with payload `{ meetingCode, displayName, cameraOn, micOn }`.
2. Accept the event only from a guest whose current presence is `lobby` in that meeting.
3. Trim `displayName`. Empty is still allowed in the lobby. If a non-empty name is sent, store it only when the trimmed length is 1 to 50. Duplicate names in one meeting are allowed.
4. Store `cameraOn` and `micOn` as booleans.
5. Ack `{ "ok": true }` on success.
6. Ack `{ "ok": false, "error": "invalid_guest" | "not_in_lobby" | "invalid_name" }` on failure.
7. Do not change meeting occupancy.
8. Learning note: these flags are presence state. They do not by themselves send audio or video. Media starts after call join, when the client creates producers.

Verification:

- A lobby guest can update display name, `cameraOn`, and `micOn` and receive `{ ok: true }`.
- The in-memory record shows the new values.
- A guest who is not in that lobby receives `{ ok: false }`.
- Meeting status does not change.

## Open questions

None.
