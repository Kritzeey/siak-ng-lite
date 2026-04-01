import type { Request, Response } from "express";
import { env } from "../../config/env";

export class AuthController {
  signUp = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(`${env.AUTH_SERVICE_URL}/v1/auth/sign-up`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();

    res.status(response.status).json(data);
  };

  logIn = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(`${env.AUTH_SERVICE_URL}/v1/auth/log-in`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();

    res.status(response.status).json(data);
  };
}
