import http from "http";
import app from "./app.js";
import config from "./config/config.js";
import connectDB from "./config/dbConnection.js";

let server;
const startServer = async () => {
  try {
    await connectDB();
    server = http.createServer(app);
    server.listen(config.database.appPort, config.database.appHost, () => {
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