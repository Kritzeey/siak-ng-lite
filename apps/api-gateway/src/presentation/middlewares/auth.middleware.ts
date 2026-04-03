import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { ITokenGenerator } from "../../application/ports/token-generator.interface";
import { UnauthorizedException } from "../../domain/exceptions/unauthorized.exception";
import type { UserPayload } from "@siak/shared-types";

declare global {
  namespace Express {
    interface Request {
      user?: UserPayload;
    }
  }
}

export const createAuthMiddleware = (tokenGenerator: ITokenGenerator) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ")
      ? authHeader.slice(7)
      : undefined;

    if (!token) {
      throw new UnauthorizedException("Missing or invalid token");
    }

    try {
      const user = tokenGenerator.verifyToken(token);

      req.user = user;

      next();
    } catch (err) {
      if (err instanceof jwt.TokenExpiredError) {
        throw new UnauthorizedException("Token has expired");
      }

      if (err instanceof jwt.JsonWebTokenError) {
        throw new UnauthorizedException("Invalid token");
      }

      throw new UnauthorizedException("Invalid or expired token");
    }
  };
};
