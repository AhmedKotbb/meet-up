import { NextFunction, Request, Response } from "express";
import { GuestStore } from "../stores/guest.store";
import { WebError } from "../utilities/web-errors";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const requireGuest = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const headerValue = req.header("X-Guest-Id");

  if (headerValue === undefined || headerValue.trim() === "") {
    next(WebError.UnAuthorized("Missing X-Guest-Id!"));
    return;
  }

  const guestId = headerValue.trim().toLowerCase();

  if (!UUID_PATTERN.test(guestId)) {
    next(WebError.BadRequest("Invalid X-Guest-Id!"));
    return;
  }

  if (!GuestStore.getInstance().has(guestId)) {
    next(WebError.UnAuthorized("Unknown guest"));
    return;
  }

  req.guestId = guestId;
  next();
};
