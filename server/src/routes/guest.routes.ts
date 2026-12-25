import { Router } from "express";
import { GuestController } from "../controllers/guest.controller";
import asyncHandler from "../middlewares/async-handler";

export class GuestRoutes {
  public router: Router = Router();
  private readonly guestController: GuestController = new GuestController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.post("/",
      asyncHandler(this.guestController.createGuest)
    );
  }
}
