import type { Request, Response, NextFunction } from "express";
import type { Role } from "../../application/ports/token-generator.interface";

export class ForbiddenException extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ForbiddenException";
  }
}

export const requireRole =
  (...allowedRoles: Role[]) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new ForbiddenException("User not authenticated");
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new ForbiddenException("Insufficient permissions");
    }

    next();
  };
