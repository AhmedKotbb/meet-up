# 06 Meeting lifecycle

## Overview

A meeting link can be used only while the meeting is open. Occupancy is based on people who have joined the call. People in the lobby do not keep the meeting open. After the last person leaves the call, a grace period starts. If the call is still empty when that period ends, the link closes and cannot be used again. A meeting that is created and never joined eventually expires.

## Users

Anyone who creates a meeting, joins a meeting, leaves a call, or tries a meeting URL, link, or code.

## Goals

- Keep a meeting joinable while it is in use or still in its grace period.
- Close a meeting link after the call has been empty past the grace period.
- Expire meetings that are created and never joined.
- Reject closed, expired, invalid, or unknown URLs, links, or codes on the join screen.

## Definitions

- **In the call:** the user has joined from the lobby and has not left.
- **In the lobby:** the user is on the pre-join screen and has not joined the call.
- **Occupied:** at least one person is in the call.
- **Empty call:** nobody is in the call.
- **Grace period:** 5 minutes after the last person leaves the call, before the link closes if the call is still empty.
- **Unused expiry:** 1 hour after create if nobody has joined the call.
- **Closed:** the meeting link and meeting code can no longer be used to join.

## Requirements

1. A newly created meeting link is usable even if nobody has joined the call yet.
2. Only people who have joined the call count as being in the meeting. People in the lobby do not count.
3. Leaving the call, closing the tab, losing network, or a browser crash removes that person from the call.
4. When the last person leaves the call, the 5-minute grace period starts.
5. During the grace period, the meeting URL, link, and meeting code still work. A person can join or rejoin.
6. If someone joins the call during the grace period, the meeting stays open and the grace period no longer applies until the call becomes empty again.
7. If the call is still empty when the grace period ends, the meeting closes.
8. After a meeting closes, its URL, link, and code cannot be used to join that meeting anymore.
9. If a meeting is created and nobody joins the call within 1 hour, the unused meeting expires.
10. After a meeting expires, its URL, link, and code cannot be used to join that meeting anymore.
11. A closed, expired, invalid, or unknown URL, link, or code shows an error on the join screen. The user can try another link or code.
12. If the meeting closes or expires while a user is on the meeting-ended screen, rejoin is no longer available.
13. If the meeting closes or expires while a user is in the lobby, Join cannot enter that meeting.

## Out of scope

- Host-ended meetings as a separate close action
- Keeping a meeting open because someone is only in the lobby
- Reopening a closed or expired meeting with the same link

## Acceptance criteria

- A created meeting can be joined by opening its URL, or by using its link or code, before anyone has entered the call, until it expires.
- A person in the lobby does not keep an empty call open.
- After the last person leaves the call, the same link still works during the 5-minute grace period.
- If nobody joins the call before the 5-minute grace period ends, the link and code stop working.
- If nobody joins the call within 1 hour of create, the unused meeting expires.
- After close or expiry, join with that URL, link, or code fails on the join screen and the user can try another value.
- Disconnect, tab close, and crash count as leaving for occupancy and close rules.

## Open questions

None.
