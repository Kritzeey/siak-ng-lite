import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import { env } from "./config/env";
import { logger } from "./infrastructure/logger/pino.logger";
import { rateLimitMiddleware } from "./presentation/middlewares/rate-limit.middleware";
import { errorMiddleware } from "./presentation/middlewares/error.middleware";
import authRoutes from "./presentation/routes/auth.routes";
import coursesRoutes from "./presentation/routes/courses.routes";

const app = express();

app.use(cors({ origin: true, credentials: true }));

app.use(helmet());

app.use(express.json());

app.use(
  morgan("combined", {
    stream: { write: (message) => logger.info(message.trim()) },
  }),
);

app.use(rateLimitMiddleware);

app.use("/v1/auth", authRoutes);
app.use("/v1/courses", coursesRoutes);

app.use(errorMiddleware);

app.listen(env.PORT, () => {
  logger.info(`API Gateway running on port ${env.PORT}`);
});
