import jwt from "jsonwebtoken";
import type { User } from "../../domain/entities/user.entity";
import type {
  ITokenGenerator,
  TokenPayload,
} from "../../application/ports/token-generator.interface";
import { env } from "../../config/env";

export class JwtTokenGenerator implements ITokenGenerator {
  generateAccessToken(user: User): string {
    const payload: TokenPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };

    return jwt.sign(payload, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
    });
  }

  verifyToken(token: string): TokenPayload {
    return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
  }
}
