import type { UserPayload } from "@siak/shared-types";

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}
