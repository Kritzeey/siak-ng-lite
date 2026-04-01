import pino from "pino";
import type { ILogger } from "../../application/ports/logger.interface";
import { env } from "../../config/env";

export const logger: ILogger = pino({
  level: env.NODE_ENV === "production" ? "info" : "debug",
  transport:
    env.NODE_ENV !== "production"
      ? {
          target: "pino-pretty",
          options: { colorize: true },
        }
      : undefined,
});
