import mongoose from "mongoose";
import { config } from "./env";

export class Database {
  private static instance: Database;

  private constructor() {}

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  public async connect(): Promise<void> {
    try {

      if(!config.MONGODB_URI) {
        throw new Error('MONGO_URI is not set');
      }

      await mongoose.connect(config.MONGODB_URI);
      mongoose.connection.on("disconnected", () => {
        console.error('Database disconnected at:', new Date());
        process.exit(1);
      });
      console.log('Connected to database successfully');
    } catch (error) {
      console.error('Error connecting to database:', error);
      throw error;
    }
  }
}