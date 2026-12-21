# Restrict CORS to the client origin

## What

`server/src/app.ts` currently calls `cors()` with no origin restriction. The TRD requires the browser client origin `CLIENT_URL`. After this task, REST CORS allows `CLIENT_URL` only.

## Why

The React app will call the API from `CLIENT_URL`. An open CORS policy is wider than the agreed architecture.

## How

1. In `server/src/app.ts`, configure `cors` with `origin: config.CLIENT_URL`.
2. Allow the `X-Guest-Id` request header, because later REST routes require it.
3. Do not change the health response body.

Verification:

- A request with `Origin: http://localhost:5173` receives `Access-Control-Allow-Origin` for that client URL.
- A request from another origin does not receive that allow header.
- `GET /api/health` still returns `200`.

## Open questions

None.
