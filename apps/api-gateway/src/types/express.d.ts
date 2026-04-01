import type { TokenPayload } from "../application/ports/token-generator.interface";

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}

export {};
