import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { env } from "./config/env";
import { logger } from "./infrastructure/logger/pino.logger";

const app = express();

app.use(cors({ origin: true, credentials: true }));

app.use(express.json());

app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.send("Hello World - API Gateway Service");
});

app.listen(env.PORT, () => {
  logger.info(`API Gateway service running on http://localhost:${env.PORT}`);
});
