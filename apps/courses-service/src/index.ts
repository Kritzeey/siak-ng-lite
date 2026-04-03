import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import { Logger } from "./infrastructure/logger/pino.logger";
const logger = new Logger();
import { errorMiddleware } from "./presentation/middlewares/error.middleware";
import courseRoutes from "./presentation/routes/course.routes";

const app = express();

app.use(
  cors({
    origin: env.FRONTEND_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.send("Hello World - Courses Service");
});

app.use("/v1/courses", courseRoutes);

app.use(errorMiddleware);

app.listen(env.PORT, () => {
  logger.info(`Courses service running on http://localhost:${env.PORT}`);
});
