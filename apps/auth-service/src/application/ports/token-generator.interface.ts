import { User } from "../../domain/entities/user.entity";
import { Role } from "../../domain/entities/user.entity";

export interface TokenPayload {
  sub: string;
  email: string;
  role: Role;
}

export interface ITokenGenerator {
  generateAccessToken(user: User): string;
  verifyToken(token: string): TokenPayload;
}
