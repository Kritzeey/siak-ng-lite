import type { NextFunction, Request, Response } from "express";
import { env } from "../../config/env";
import { ForbiddenException } from "../../domain/exceptions/forbidden.exception";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

const allowedOrigins = env.FRONTEND_URL.split(",")
  .map((origin) => origin.trim())
  .filter((origin) => origin.length > 0);

const isAllowedOrigin = (origin: string): boolean => {
  return allowedOrigins.includes(origin);
};

const parseOriginFromReferer = (referer: string): string | null => {
  try {
    return new URL(referer).origin;
  } catch {
    return null;
  }
};

export const csrfProtectionMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  if (SAFE_METHODS.has(req.method)) {
    next();
    return;
  }

  const hasCookieSession =
    typeof req.cookies?.access_token === "string" &&
    req.cookies.access_token.length > 0;

  if (!hasCookieSession) {
    next();
    return;
  }

  const requestOrigin = req.headers.origin;

  if (typeof requestOrigin === "string") {
    if (!isAllowedOrigin(requestOrigin)) {
      throw new ForbiddenException("Invalid request origin");
    }

    next();
    return;
  }

  const referer = req.headers.referer;

  if (typeof referer === "string") {
    const refererOrigin = parseOriginFromReferer(referer);

    if (!refererOrigin || !isAllowedOrigin(refererOrigin)) {
      throw new ForbiddenException("Invalid request referer");
    }

    next();
    return;
  }

  throw new ForbiddenException("Missing request origin");
};
