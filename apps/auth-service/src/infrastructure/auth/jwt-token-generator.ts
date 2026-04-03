import jwt from "jsonwebtoken";
import type { User } from "../../domain/entities/user.entity";
import type {
  ITokenGenerator,
  UserPayload,
} from "../../application/ports/token-generator.interface";
import { env } from "../../config/env";

export class JwtTokenGenerator implements ITokenGenerator {
  generateAccessToken(user: User): string {
    const payload: UserPayload = {
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    };

    return jwt.sign(payload, env.JWT_SECRET, {
      expiresIn: env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
    });
  }

  verifyToken(token: string): UserPayload {
    return jwt.verify(token, env.JWT_SECRET) as UserPayload;
  }
}
