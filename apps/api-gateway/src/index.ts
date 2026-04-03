import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import { Logger } from "./infrastructure/logger/pino.logger";
const logger = new Logger();
import { rateLimitMiddleware } from "./presentation/middlewares/rate-limit.middleware";
import { errorMiddleware } from "./presentation/middlewares/error.middleware";
import { csrfProtectionMiddleware } from "./presentation/middlewares/csrf.middleware";
import authRoutes from "./presentation/routes/auth.routes";
import coursesRoutes from "./presentation/routes/courses.routes";

const app = express();

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  }),
);

app.use(helmet());

app.use(express.json());
app.use(cookieParser());

app.use(morgan("dev"));

app.use(rateLimitMiddleware);
app.use(csrfProtectionMiddleware);

app.use("/v1/auth", authRoutes);
app.use("/v1/courses", coursesRoutes);

app.use(errorMiddleware);

app.listen(env.PORT, () => {
  logger.info(`API Gateway running on port ${env.PORT}`);
});
