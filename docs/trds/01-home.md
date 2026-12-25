# 01 Home

PRD: [01 Home](../prds/01-home.md)

## Purpose

Define how the client starts a guest session and how the home screen routes a user into create or join. Opening a meeting URL skips home and starts join.

## Client

### Routes

- `/` renders Home.
- Home has two actions: Create meeting, Join meeting.
- Create meeting calls the create flow in [02 Create meeting](./02-create-meeting.md).
- Join meeting navigates to `/join`, specified in [03 Join meeting](./03-join-meeting.md).
- `/meet/:meetingCode` does not render Home. It starts join.

### Guest session

1. On first load in a browser session, the client calls `POST /api/guests` if `sessionStorage` has no `guestId`.
2. The client stores the returned `guestId` in `sessionStorage`.
3. Later REST calls send `X-Guest-Id`.
4. Socket.IO connections send `guestId` in handshake auth.
5. Home does not ask for a display name, sign-up, or login.

## API

### `POST /api/guests`

Creates a guest ID for the current browser session.

Request body: none.

Success `201`:

```json
{
  "statusCode": 201,
  "message": "Guest created",
  "data": {
    "guestId": "uuid"
  },
  "timestamp": "string"
}
```

The server stores issued guest IDs in memory for the process lifetime. A guest ID is not an account.

## Constraints

- Home is available without an account.
- Opening `{CLIENT_URL}/meet/{meetingCode}` must not land on `/`.

## Open questions

None in this document. HTTPS is tracked in the [TRD index](./README.md).
