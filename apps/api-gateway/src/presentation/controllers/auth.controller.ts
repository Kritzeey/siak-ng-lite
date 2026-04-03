import type { Request, Response } from "express";
import { env } from "../../config/env";
import { UnauthorizedException } from "../../domain/exceptions/unauthorized.exception";

const resolveToken = (req: Request): string | undefined => {
  const cookieToken = req.cookies?.access_token;

  if (typeof cookieToken === "string" && cookieToken.length > 0) {
    return cookieToken;
  }

  const authHeader = req.headers.authorization;

  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }

  return undefined;
};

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
    const token = resolveToken(req);

    if (!token) {
      throw new UnauthorizedException("Unauthorized");
    }

    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
    };

    if (typeof req.headers.cookie === "string") {
      headers.Cookie = req.headers.cookie;
    }

    const response = await fetch(`${env.AUTH_SERVICE_URL}/v1/auth/me`, {
      method: "GET",
      headers,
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
    const cookieHeaders = (
      sourceResponse.headers as Headers & {
        getSetCookie?: () => string[];
      }
    ).getSetCookie?.();

    if (cookieHeaders && cookieHeaders.length > 0) {
      targetResponse.setHeader("Set-Cookie", cookieHeaders);
      return;
    }

    const setCookieHeader = sourceResponse.headers.get("set-cookie");

    if (setCookieHeader) {
      targetResponse.setHeader("Set-Cookie", setCookieHeader);
    }
  }
}
