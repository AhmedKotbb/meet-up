# 05 Meeting call

PRD: [05 Meeting call](../prds/05-meeting-call.md)

## Purpose

Run the real-time call after lobby Join: microphone audio, camera video, screen share, participant list, copy meeting link, and leave.

## Client

Route: `/meetings/:meetingCode/call`

The call screen:

- Renders remote audio and video from mediasoup consumers
- Renders local camera preview when the camera is on
- Renders the active screen share
- Lets the participant mute or unmute the microphone
- Lets the participant turn the camera on or off
- Lets the participant start or stop screen share
- Shows in-call participants by display name
- Lets the participant copy the meeting link
- Lets the participant leave

Initial media state is the lobby state. If the user left camera off or microphone muted, the call starts that way.

If camera or microphone permission was denied, the participant stays in the call with that device off.

Screen share uses `getDisplayMedia({ video: true, audio: true })`. If the browser does not provide shared audio, screen video still proceeds.

Leave, tab close, network loss, and browser crash all end that participant's call presence. After an intentional Leave, the client navigates to `/meetings/:meetingCode/ended`.

Ended screen:

- Go home: navigate to `/`
- Rejoin, if `GET /api/meetings/:meetingCode` is still joinable: navigate to the lobby

## Media architecture

- Each meeting has one mediasoup router.
- Each in-call participant creates one send transport and one receive transport.
- Producers:
  - microphone audio
  - camera video
  - screen video
  - screen audio, when the browser provides it
- Other participants consume those producers through the SFU.
- ICE uses configured STUN and TURN from coturn.
- The client uses `mediasoup-client`.

There is no product participant cap. The deployment may still hit SFU or TURN resource limits.

## Socket.IO call events

### `call:join`

Client payload:

```json
{
  "meetingCode": "abc-defg-hij",
  "displayName": "string",
  "cameraOn": false,
  "micOn": false
}
```

Server:

1. Rejects if the meeting is `closed` or `expired`
2. Moves the guest from `lobby` to `in_call`
3. Applies occupancy rules in [06 Meeting lifecycle](./06-meeting-lifecycle.md)
4. Returns router RTP capabilities, ICE servers, and the current in-call participant list

### mediasoup signaling

These events are request/ack pairs:

- `media:rtp-capabilities`
- `media:create-transport`
- `media:connect-transport`
- `media:produce`
- `media:consume`
- `media:resume-consumer`

`media:produce` includes `kind` and `appData.source` of `mic`, `camera`, `screen-video`, or `screen-audio`.

### `call:media-state`

Client payload:

```json
{
  "meetingCode": "abc-defg-hij",
  "cameraOn": false,
  "micOn": false
}
```

Server broadcasts the updated participant state to the meeting.

### `screen:start`

Client asks to become the active screen sharer.

Server:

1. If another guest is sharing, stop that share first
2. Close the previous screen producers
3. Emit `screen:replaced` to the previous sharer so that client stops local screen tracks
4. Set `activeScreenShareGuestId` to the new sharer
5. Allow the new screen producers

Only one screen share is active at a time. A second start replaces the current share.

### `screen:stop`

The current sharer stops sharing. Server closes screen producers and clears `activeScreenShareGuestId`.

### `call:leave`

Marks the guest as no longer `in_call`, closes that guest's transports and producers, updates occupancy, and broadcasts the participant list.

### `call:participants`

Server event with the current `in_call` list:

```json
{
  "meetingCode": "abc-defg-hij",
  "participants": [
    {
      "guestId": "uuid",
      "displayName": "string",
      "cameraOn": false,
      "micOn": false,
      "sharingScreen": false
    }
  ]
}
```

### Disconnect

Socket disconnect of an `in_call` guest is treated as `call:leave`.

## Constraints

- Participant list shows only people in the call.
- Duplicate display names are allowed. The list still shows each participant.
- Chat, recording, and host moderation are out of scope.
- Supported browsers: latest Chrome, Firefox, and Safari.

## Open questions

None.
