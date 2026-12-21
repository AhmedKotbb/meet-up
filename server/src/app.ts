import express, { Application } from "express";
import helmet from "helmet";
import cors from "cors";
import { HealthRoutes } from "./routes/health.routes";
import { errorHandler, errorNotFoundHandler } from "./middlewares/error-handler";


export class App {
  public app: Application;
  private healthRoutes: HealthRoutes = new HealthRoutes();

  constructor() {
    this.app = express();
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares(): void {
    this.app.use(express.json());
    this.app.use(helmet());
    this.app.use(cors());
  }

  private initializeRoutes(): void {
    this.app.use("/api/health", this.healthRoutes.router);
  }

  private initializeErrorHandling(): void {
    this.app.use(errorNotFoundHandler);
    this.app.use(errorHandler);
  }

}