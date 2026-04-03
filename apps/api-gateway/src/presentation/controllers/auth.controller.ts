import type { Request, Response } from "express";
import { env } from "../../config/env";

export class AuthController {
  signUp = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(`${env.AUTH_SERVICE_URL}/v1/auth/sign-up`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(req.body),
    });

    this.forwardCookies(response, res);

    const data = await response.json();

    res.status(response.status).json(data);
  };

  logIn = async (req: Request, res: Response): Promise<void> => {
    const response = await fetch(`${env.AUTH_SERVICE_URL}/v1/auth/log-in`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(req.body),
    });

    this.forwardCookies(response, res);

    const data = await response.json();

    res.status(response.status).json(data);
  };

  getMe = async (req: Request, res: Response): Promise<void> => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ")
      ? authHeader.slice(7)
      : undefined;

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
      credentials: "include",
    });

    this.forwardCookies(response, res);

    const data = await response.json();
    res.status(response.status).json(data);
  };

  logout = async (_req: Request, res: Response): Promise<void> => {
    res.clearCookie("access_token", {
      httpOnly: true,
      secure: env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    });

    res.status(200).json({ success: true, message: "Logged out" });
  };

  private forwardCookies(
    sourceResponse: globalThis.Response,
    targetResponse: Response,
  ): void {
    const setCookieHeaders = sourceResponse.headers.get("set-cookie");

    if (setCookieHeaders) {
      const cookies = setCookieHeaders.split(",");
      for (const cookie of cookies) {
        targetResponse.appendHeader("Set-Cookie", cookie.trim());
      }
    }
  }
}
