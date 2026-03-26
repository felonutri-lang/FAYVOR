import http from "http";
import app from "./app.ts";
import config from "./config/config.ts";
import connectDB from "./config/dbConnection.ts";

let server: any;
const startServer = async () => {
  try {
    await connectDB();
    server = http.createServer(app);
    server.listen(config.database.appPort, () => {
      console.log(`${process.env.APP_NAME} running at ${process.env.APP_URL}`);
    });
  } catch (error) {
    console.error("Startup Error:", error);
    process.exit(1);
  }
};

startServer();
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
  server?.close(() => process.exit(1));
});
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  server?.close(() => process.exit(1));
});