import type { UserPayload, Role } from "@siak/shared-types";
import type { User } from "../../domain/entities/user.entity";

export type { UserPayload, Role };

export interface ITokenGenerator {
  generateAccessToken(user: User): string;
  verifyToken(token: string): UserPayload;
}
