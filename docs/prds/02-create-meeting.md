# 02 Create meeting

## Overview

A guest can create a new meeting from the home screen. After the meeting is created, the app shows the meeting link and meeting code so they can be copied. The creator then continues to the pre-join lobby and, after joining from the lobby, enters the call.

## Users

The meeting creator, acting as a guest.

## Goals

- Create a meeting with as little setup as possible.
- Give the creator a link and code they can share.
- Put the creator through the same lobby as other participants before they enter the call.

## Requirements

1. A guest can create a meeting from the home screen without signing in.
2. Creating a meeting produces a meeting link and a meeting code.
3. After the meeting is created, the app shows the meeting link and meeting code.
4. The creator can copy the meeting link and meeting code after create.
5. After create, the creator goes to the [pre-join lobby](./04-prejoin-lobby.md). The creator does not skip the lobby.
6. The creator enters the call only after joining from the lobby.
7. A newly created meeting link is usable even if nobody has joined the call yet. Unused meetings still follow the expiry rule in [06 Meeting lifecycle](./06-meeting-lifecycle.md).
8. Copying the link after create does not by itself put anyone else into the call. Other people join by opening the meeting URL, or by pasting the link or code, as described in [03 Join meeting](./03-join-meeting.md).

## Out of scope

- Meeting title, password, waiting room, or scheduled start time
- Sending invites from inside the app
- Creator-only host controls

## Acceptance criteria

- A guest can create a meeting from the home screen.
- After create, the meeting link and meeting code are visible and can be copied.
- The creator is taken to the pre-join lobby, not directly into the call.
- The new meeting link can be used to join while the meeting is still open.

## Open questions

None. Unused meetings expire after 1 hour, as specified in [06 Meeting lifecycle](./06-meeting-lifecycle.md).
