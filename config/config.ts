
import dotenv from "dotenv";
dotenv.config();

const database={
    appEnvironment: process.env.NODE_ENV,
    appUrl: process.env.MONGODB_URI,
    appPort: process.env.APP_PORT,
    appName: process.env.APP_NAME,
    appHosting: process.env.APP_URL,
}
const security={
    corsOrigin: process.env.CORS_ORIGIN,
    rateLimit: process.env.RATE_LIMIT,
    windowsMsLimit: parseInt(process.env.WINDOWS_MS_LIMIT!),
}
const config = {
  database,
  security,
};

export default config;