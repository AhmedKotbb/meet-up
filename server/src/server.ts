import { App } from "./app";
import { Database } from "./config/database";
import { config } from "./config/env";

class Server {
  private app: App;
  private database: Database;

  constructor() {
    this.app = new App();
    this.database = Database.getInstance();
  }

  public async start(): Promise<void> {
    try {
      await this.database.connect();

      const PORT = config.PORT;
      this.app.app.listen(PORT, () => {
        console.log(`Server listening on http://localhost:${PORT}`);
        console.log(`You can check the server status at http://localhost:${PORT}/api/health`);
      });
    } catch (error) {
      console.error("Server startup failed:", error);
      process.exit(1);
    }
  }
}

const server = new Server();
server.start();