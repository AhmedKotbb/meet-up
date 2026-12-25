# 01 Home

## Overview

When a user opens Meet Up at the app home, they land on the home screen. From there they can create a new meeting or start joining an existing meeting. Opening a meeting URL starts the join flow instead of the home screen.

## Users

Guests. No sign-up or login is required.

## Goals

- Let a first-time user start a meeting immediately.
- Let a user begin joining a meeting with a link or meeting code.
- Let a user who opens a meeting URL start joining that meeting.

## Requirements

1. The home screen is the first screen when a user opens the app home.
2. The home screen offers two actions:
   - Create a new meeting
   - Join a meeting
3. Choosing create starts the create-meeting flow in [02 Create meeting](./02-create-meeting.md).
4. Choosing join starts the join-meeting flow in [03 Join meeting](./03-join-meeting.md).
5. The home screen does not ask for a display name. Display name is collected in the [pre-join lobby](./04-prejoin-lobby.md).
6. The home screen does not require an account.
7. Opening a meeting URL does not show the home screen first. It starts the join flow in [03 Join meeting](./03-join-meeting.md).

## Out of scope

- Account sign-up or login
- Meeting history or a list of past meetings

## Acceptance criteria

- A guest who opens the app home sees the home screen with create and join actions.
- Create takes the user into the create-meeting flow.
- Join takes the user into the join-meeting flow.
- Opening a meeting URL starts the join flow and does not land on the home screen first.
- The user is not asked to sign up, log in, or enter a display name on the home screen.

## Open questions

None.
