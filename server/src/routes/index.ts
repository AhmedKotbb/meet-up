import { Router } from "express";
import { GuestRoutes } from "./guest.routes";
import { HealthRoutes } from "./health.routes";

export class MainRouter {
  public router: Router = Router();
  public healthRoutes: HealthRoutes = new HealthRoutes();
  public guestRoutes: GuestRoutes = new GuestRoutes();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.use("/health", this.healthRoutes.router);
    this.router.use("/guests", this.guestRoutes.router);
  }
}