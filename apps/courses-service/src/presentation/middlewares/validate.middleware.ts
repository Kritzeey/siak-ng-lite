import type { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { BadRequestException } from "../../domain/exceptions/bad-request.exception";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const validateUUID = (
  paramName: string = "id",
): ((req: Request, _res: Response, next: NextFunction) => void) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const id = req.params[paramName];

    if (!id || typeof id !== "string" || !UUID_REGEX.test(id)) {
      throw new BadRequestException(`Invalid ${paramName} format`);
    }

    next();
  };
};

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
