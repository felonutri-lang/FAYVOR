import mongoose from "mongoose"
import config from "./config.ts";
const connectDB = async () => {
  try {
    await mongoose.connect(config.database.appUrl as string);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

export default connectDB;
