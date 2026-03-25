
import mongoSanitize  from "express-mongo-sanitize"
import rateLimit  from "express-rate-limit"
import express  from "express"
import pino from "pino";
import pinoHttp from "pino-http";
import helmet  from "helmet"
import cors  from "cors"
import { StatusCodes } from "./utils/statusCodes.util.ts";
import config from "./config/config.js";

const corsOptions = {
  optionsSuccessStatus: StatusCodes.OK,
  origin: config.security.corsOrigin,
};

const rateLimitOptions = {
  max: config.security.rateLimit,
  windowMs: config.security.windowsMsLimit,
  message: {
    message: "Too many request from this IP, Please try again Later",
    code: StatusCodes.TOO_MANY_REQUESTS,
    status: "Error",
    data: null,
  },
};

const app = express();

app.set("trust proxy", 1);

const logger = pino({
  level: "info", transport: { target: "pino-pretty", options: {colorize: true}},
});

app.use(pinoHttp({
  logger, customProps: (req) => {const userIP = (req.headers["x-forwarded-for"] ?? req.ip)?.split(",")[0].trim();
    return {clientIp: userIP};
  }
}));
app.use(pinoHttp({ logger }));
app.use(rateLimit(rateLimitOptions));

//Middlewares
app.use(helmet());
app.use(express.json());
app.use(mongoSanitize());
app.use(cors(corsOptions));


app.use((req, res, next) => {
  next(new AppError("API Route Not Found", StatusCodes.NOT_FOUND));
});


export default app;
