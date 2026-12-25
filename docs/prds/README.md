# Meet Up PRDs

Meet Up is a real-time video calling web app. A guest can create a meeting or join one by opening the meeting URL, or by pasting a meeting link or meeting code. People in a call can use microphone audio, camera video, and screen share.

These documents record agreed product requirements only. Open questions stay open until they are decided.

## Index

| ID | Document | Summary |
| --- | --- | --- |
| 01 | [Home](./01-home.md) | App home: create a meeting or start joining. Opening a meeting URL starts join |
| 02 | [Create meeting](./02-create-meeting.md) | Create a meeting and receive a shareable link and code |
| 03 | [Join meeting](./03-join-meeting.md) | Join by opening a meeting URL, or by pasting a meeting link or meeting code |
| 04 | [Pre-join lobby](./04-prejoin-lobby.md) | Display name, device preview, and enter the call |
| 05 | [Meeting call](./05-meeting-call.md) | In-call audio, camera, screen share, participants, leave |
| 06 | [Meeting lifecycle](./06-meeting-lifecycle.md) | When a meeting stays open, expires, or closes |

## Product scope

In scope for the first version:

- Browser web app
- Guest use with no sign-up or login
- Create a meeting
- Join by opening a meeting URL
- Join with a pasted meeting link or meeting code
- Pre-join lobby
- Real-time call with microphone, camera, and screen share
- Meeting close rules when the call is empty

Out of scope unless a later PRD adds them:

- Accounts, sign-up, and login
- In-meeting text chat
- Native mobile apps

## Agreed product rules

- Users are guests. There is no sign-up or login.
- The first screen lets a user create a meeting or join a meeting.
- Display name is first required in the pre-join lobby.
- After create, the creator sees the meeting link and meeting code, then goes through the lobby, then enters the call.
- A user can join by opening the meeting URL, or by pasting a full meeting link or a meeting code.
- Camera starts off. Microphone starts muted.
- If camera or microphone permission is denied, the user can still join with that device off.
- Only one person can share a screen at a time. If a second person starts sharing, the second share replaces the current share.
- Only people who have joined the call count as being in the meeting.
- After the last person leaves the call, a 5-minute grace period starts. The link still works during that period. If the call is still empty when the grace period ends, the link closes and cannot be used again.
- A meeting that is created and never joined expires after 1 hour.
- There is no product limit on the number of people in a meeting.

## Open questions

None.
