# 03 Join meeting

## Overview

A guest joins a meeting by opening the meeting URL, or by pasting a full meeting link or a meeting code. After a valid, open meeting is accepted, the user continues to the pre-join lobby.

## Users

Guests who received a meeting URL, meeting link, or meeting code.

## Goals

- Let a user join by opening the meeting URL.
- Let a user join with either the full meeting link or the meeting code.
- Keep the user on the join screen when the link, code, or URL cannot be used, so they can try another value.

## Requirements

1. Join can start in either of these ways:
   - The user chooses join on the home screen and pastes a full meeting link or a meeting code
   - The user opens or clicks the meeting URL
2. The join screen accepts either:
   - A full meeting link
   - A meeting code
3. Opening or clicking a meeting URL starts the join flow for that meeting.
4. A valid, open meeting URL, link, or code takes the user to the [pre-join lobby](./04-prejoin-lobby.md). Opening the URL does not skip the lobby or put the user directly into the call.
5. If the URL, link, or code is closed, invalid, unknown, or expired, the app shows an error on the join screen.
6. After that error, the user stays on the join screen and can try another link or code.
7. Join does not require an account.
8. Join does not ask for a display name. Display name is collected in the lobby.

## Out of scope

- Joining from a meeting history list
- Password-protected meetings
- Skipping the lobby after opening a meeting URL

## Acceptance criteria

- A user can reach the lobby by opening a valid open meeting URL.
- A user can reach the lobby by pasting a valid open meeting link.
- A user can reach the lobby by pasting a valid open meeting code.
- Opening a meeting URL does not put the user directly into the call.
- A closed, invalid, unknown, or expired URL, link, or code shows an error on the join screen.
- After that error, the user can enter a different link or code without leaving the join screen.

## Open questions

None.
