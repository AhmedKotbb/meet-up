# 04 Pre-join lobby

## Overview

Before entering a call, every user goes through a pre-join lobby. This includes the meeting creator and people who join by opening a meeting URL or by pasting a link or code. In the lobby the user sets a display name, can preview and toggle camera and microphone, and then joins the call.

## Users

Any guest who created a meeting, opened a valid meeting URL, or whose meeting link or code was accepted.

## Goals

- Collect a required display name before the call.
- Let the user check camera and microphone before entering.
- Let the user enter the call only when they choose Join.

## Requirements

1. The lobby is required after create and after a successful join. Users do not go straight into the call.
2. The user must enter a display name before joining the call.
3. A display name is valid when it is non-empty. Duplicate names in the same meeting are allowed.
4. The user can edit the display name in the lobby.
5. The lobby can show a camera preview.
6. The user can turn the camera on or off in the lobby.
7. The user can mute or unmute the microphone in the lobby.
8. Camera starts off. Microphone starts muted.
9. If the browser denies camera or microphone permission, the user can still join the call with that device off.
10. The lobby shows the meeting link and meeting code, and the user can copy them.
11. The user enters the call by choosing Join.
12. Being in the lobby does not count as being in the meeting call. Occupancy rules are defined in [06 Meeting lifecycle](./06-meeting-lifecycle.md).
13. If the meeting closes or expires while the user is still in the lobby, Join cannot put them into that meeting. The user sees an error and can return to join with another link or code.

## Out of scope

- Asking for the display name on the home screen
- Requiring unique display names
- Blocking join until camera or microphone permission is granted

## Acceptance criteria

- Creator and joiners both see the lobby before the call.
- Join stays unavailable until a non-empty display name is entered.
- Two people in the same meeting may use the same display name.
- Camera preview, camera toggle, and microphone toggle are available in the lobby.
- Camera is off and microphone is muted unless the user turns them on.
- A user denied camera or microphone permission can still join with that device off.
- The meeting link and meeting code can be copied from the lobby.
- Choosing Join enters the call when the meeting is still open.

## Open questions

None.
