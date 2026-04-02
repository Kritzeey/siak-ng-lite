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
      credentials: "include",
    });

    const data = await response.json();
    const token = data.data?.token;

    if (token) {
      res.setHeader(
        "Set-Cookie",
        `token=${token}; HttpOnly; Path=/; Max-Age=86400; SameSite=Strict`,
      );
    }

    res.status(response.status).json(data);
  };

  getMe = async (req: Request, res: Response): Promise<void> => {
    const token = req.cookies?.token;

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
        data: null,
      });
      return;
    }

    const response = await fetch(`${env.AUTH_SERVICE_URL}/v1/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    res.status(response.status).json(data);
  };

  logout = async (_req: Request, res: Response): Promise<void> => {
    res.setHeader(
      "Set-Cookie",
      "token=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict",
    );
    res.status(200).json({ success: true, message: "Logged out" });
  };
}
