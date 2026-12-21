# Treat socket disconnect as leave

## What

Closing the tab, losing network, or a browser crash counts as leaving. After this task, Socket.IO disconnect of an `in_call` guest is treated as `call:leave`. Disconnect of a lobby guest only removes lobby presence.

A replaced guest connection from task 11 also disconnects the old socket, so that old socket follows the same rule.

## Why

Occupancy and close rules must not depend on a clean Leave click. The TRDs treat disconnect as leaving the call.

## How

1. On Socket.IO disconnect, find the guest by `socketId`.
2. If the guest is `lobby`, remove lobby presence. Do not change meeting occupancy.
3. If the guest is `in_call`, run the same cleanup as `call:leave`, including `media:producer-closed` for that guest's producers.
4. If the disconnect came from replacing an old connection with a new one for the same `guestId`, still treat the old socket as leave or lobby cleanup, according to the old presence state.
5. Broadcast `call:participants` after an in-call disconnect.

Verification:

- An in-call guest disconnects the socket. The guest disappears from the participant list.
- If that guest was last in the call, status becomes `grace`.
- A lobby guest disconnects. Meeting status does not change.
- A second connection with the same `guestId` disconnects the first socket and applies this rule to the first socket.

## Open questions

None.
