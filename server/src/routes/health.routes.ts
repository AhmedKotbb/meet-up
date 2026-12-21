import { Router } from "express";
import { Request, Response, NextFunction } from "express";
import { responseHandler } from "../utilities/api-response";

export class HealthRoutes {
  public router: Router = Router();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.get("/", (req: Request, res: Response, next: NextFunction) => {
      responseHandler(res, 200, "Meetup Server is running");
    });
  }
}