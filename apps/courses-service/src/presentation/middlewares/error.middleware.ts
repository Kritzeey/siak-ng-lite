import type { Request, Response } from "express";
import { HttpException } from "../../domain/exceptions/http.exception";
import { ForbiddenException } from "../../domain/exceptions/forbidden.exception";

export const errorMiddleware = (
  err: Error,
  _req: Request,
  res: Response,
): void => {
  if (err instanceof HttpException) {
    res.status(err.statusCode).json({
      success: false,
      error: err.name,
      message: err.message,
      statusCode: err.statusCode,
    });

    return;
  }

  if (err instanceof ForbiddenException) {
    res.status(403).json({
      success: false,
      error: err.name,
      message: err.message,
      statusCode: 403,
    });

    return;
  }

  res.status(500).json({
    success: false,
    error: "InternalServerError",
    message: "Internal server error",
    statusCode: 500,
  });
};
