import type { User } from "../../domain/entities/user.entity";
import type { Role } from "../../domain/entities/user.entity";

export interface TokenPayload {
  sub: string;
  email: string;
  name: string;
  role: Role;
}

export interface ITokenGenerator {
  generateAccessToken(user: User): string;
  verifyToken(token: string): TokenPayload;
}
