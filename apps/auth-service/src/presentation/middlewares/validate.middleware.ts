import type { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { BadRequestException } from "../../domain/exceptions/bad-request.exception";

export const validateBody = <T>(schema: z.ZodType<T>) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const fieldErrors = z.flattenError(result.error).fieldErrors;
      const firstError = Object.values(fieldErrors).flat()[0] as
        | string
        | undefined;

      throw new BadRequestException(firstError ?? "Invalid request body");
    }

    req.body = result.data;
    next();
  };
};
