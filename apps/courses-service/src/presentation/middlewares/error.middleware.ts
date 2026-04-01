import type { Request, Response } from "express";
import { HttpException } from "../../domain/exceptions/http.exception";

export const errorMiddleware = (
  err: Error,
  _req: Request,
  res: Response,
): void => {
  if (err instanceof HttpException) {
    res.status(err.statusCode).json({
      error: err.name,
      message: err.message,
      statusCode: err.statusCode,
    });

    return;
  }

  res.status(500).json({
    error: "InternalServerErrorException",
    message: "Internal server error",
    statusCode: 500,
  });
};
