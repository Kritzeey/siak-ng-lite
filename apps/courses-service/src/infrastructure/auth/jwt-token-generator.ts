import jwt from "jsonwebtoken";
import type {
  ITokenGenerator,
  UserPayload,
} from "../../application/ports/token-generator.interface";
import { env } from "../../config/env";

export class JwtTokenGenerator implements ITokenGenerator {
  verifyToken(token: string): UserPayload {
    return jwt.verify(token, env.JWT_SECRET) as UserPayload;
  }
}
