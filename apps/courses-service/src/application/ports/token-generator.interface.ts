import type { UserPayload } from "@siak/shared-types";

export type { UserPayload };

export interface ITokenGenerator {
  verifyToken(token: string): UserPayload;
}
