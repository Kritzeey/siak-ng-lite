import pino from "pino";
import type { ILogger } from "../../application/ports/logger.interface";
import { env } from "../../config/env";

export class Logger implements ILogger {
  private readonly logger: ReturnType<typeof pino>;

  constructor() {
    this.logger = pino({
      level: env.NODE_ENV === "production" ? "info" : "debug",
      transport:
        env.NODE_ENV !== "production"
          ? {
              target: "pino-pretty",
              options: { colorize: true },
            }
          : undefined,
    });
  }

  info(message: string): void {
    this.logger.info(message);
  }

  error(message: string): void {
    this.logger.error(message);
  }

  debug(message: string): void {
    this.logger.debug(message);
  }

  warn(message: string): void {
    this.logger.warn(message);
  }
}
