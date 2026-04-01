import type { Role } from "../../domain/entities/course.entity";

export interface TokenPayload {
  sub: string;
  email: string;
  role: Role;
}

export interface ITokenGenerator {
  verifyToken(token: string): TokenPayload;
}
