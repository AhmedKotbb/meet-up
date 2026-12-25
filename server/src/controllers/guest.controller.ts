import { Request, Response, NextFunction } from "express";
import { GuestService } from "../services/guest.service";
import { responseHandler } from "../utilities/api-response";

export class GuestController {
  private readonly guestService: GuestService = new GuestService();

  public createGuest = async (req: Request, res: Response, next: NextFunction) => {
    const guest = await this.guestService.createGuest();
    responseHandler(res, 201, "Guest session created successfully", guest);
  };
}
