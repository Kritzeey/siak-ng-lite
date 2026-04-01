/// <reference path="../../types/express.d.ts" />
import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JwtTokenGenerator } from "../../infrastructure/auth/jwt-token-generator";
import { UnauthorizedException } from "../../domain/exceptions/unauthorized.exception";

const tokenGenerator = new JwtTokenGenerator();

export const authMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    throw new UnauthorizedException("Missing or invalid authorization header");
  }

  const token = authHeader.slice(7);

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
