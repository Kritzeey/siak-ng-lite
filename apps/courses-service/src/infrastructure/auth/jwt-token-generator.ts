import jwt from "jsonwebtoken";
import type {
  ITokenGenerator,
  TokenPayload,
} from "../../application/ports/token-generator.interface";
import { env } from "../../config/env";

export class JwtTokenGenerator implements ITokenGenerator {
  verifyToken(token: string): TokenPayload {
    return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
  }
}
