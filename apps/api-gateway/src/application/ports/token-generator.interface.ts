import type { UserPayload, Role } from "@siak/shared-types";

export type { UserPayload, Role };

export interface ITokenGenerator {
  verifyToken(token: string): UserPayload;
}
