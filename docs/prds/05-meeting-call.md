# 05 Meeting call

## Overview

The meeting call is the real-time session after a user joins from the lobby. Participants can use microphone audio, turn the camera on, share a screen, see who is in the meeting, copy the meeting link, and leave.

## Users

Guests who joined the call from the pre-join lobby.

## Goals

- Support a real-time video call with audio.
- Let each participant control camera, microphone, and screen share.
- Let participants see who is in the call and copy the meeting link.
- Let a participant leave the call.

## Requirements

### Media

1. The call includes microphone audio.
2. The call includes camera video.
3. The call includes screen share.
4. Camera starts off when the user enters the call, unless they turned it on in the lobby.
5. Microphone starts muted when the user enters the call, unless they unmuted it in the lobby.
6. A participant can mute or unmute the microphone during the call.
7. A participant can turn the camera on or off during the call.
8. If camera or microphone permission was denied, the participant can stay in the call with that device off.

### Screen share

9. A participant can start and stop sharing their screen.
10. Screen share includes screen video.
11. Screen share also includes shared tab or system audio when the browser allows it.
12. Only one person can share a screen at a time.
13. If a second person starts sharing while a screen share is already active, the second share replaces the current share. The previous share stops, and the new share becomes the active share.

### People and meeting identity

14. A participant can see who is in the meeting.
15. Participant identity in the call is the display name chosen in the lobby.
16. A participant can copy the meeting link during the call.
17. There is no product limit on the number of people in a meeting.

### Leave

18. A participant can leave the meeting.
19. Closing the tab, losing network, or a browser crash counts as leaving.
20. After leaving, the user sees a meeting-ended screen.
21. From the meeting-ended screen, the user can go back to the home screen.
22. From the meeting-ended screen, the user can rejoin if the meeting link is still open. Rejoin returns them to the lobby, then the call, using the same join rules.

## Out of scope

- In-meeting text chat
- Recording
- Host mute, remove participant, or other moderation controls
- Native mobile apps

## Acceptance criteria

- Participants in a call can hear microphone audio from others who are unmuted.
- A participant can turn camera on and off and mute or unmute the microphone.
- A participant can start and stop screen share, including shared audio when the browser allows it.
- Only one screen share is active at a time.
- If a second person starts sharing while a share is already active, the second share replaces the current share.
- The participant list shows the people currently in the meeting by display name.
- The meeting link can be copied during the call.
- Leaving, closing the tab, losing network, or a crash removes that person from the call.
- After leave, the meeting-ended screen offers home and, if the link is still open, rejoin.

## Open questions

None.
