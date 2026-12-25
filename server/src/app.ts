import express, { Application } from "express";
import helmet from "helmet";
import cors from "cors";
import { errorHandler, errorNotFoundHandler } from "./middlewares/error-handler";
import { MainRouter } from "./routes";


export class App {
  public app: Application;
  private mainRouter: MainRouter = new MainRouter();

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
    this.app.use("/api", this.mainRouter.router);
  }

  private initializeErrorHandling(): void {
    this.app.use(errorNotFoundHandler);
    this.app.use(errorHandler);
  }

}