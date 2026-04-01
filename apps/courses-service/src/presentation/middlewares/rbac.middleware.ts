import type { Request, Response, NextFunction } from "express";
import type { Role } from "../../domain/entities/course.entity";
import { ForbiddenException } from "../../domain/exceptions/forbidden.exception";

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
