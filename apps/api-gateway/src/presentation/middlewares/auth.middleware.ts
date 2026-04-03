import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import type { ITokenGenerator } from "../../application/ports/token-generator.interface";
import { UnauthorizedException } from "../../domain/exceptions/unauthorized.exception";

const resolveToken = (req: Request): string | undefined => {
  const cookieToken = req.cookies?.access_token;

  if (typeof cookieToken === "string" && cookieToken.length > 0) {
    return cookieToken;
  }

  const authHeader = req.headers.authorization;

  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }

  return undefined;
};

export const createAuthMiddleware = (tokenGenerator: ITokenGenerator) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const token = resolveToken(req);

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
