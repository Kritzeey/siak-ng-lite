import type { Request, Response } from "express";
import type { SignUp } from "../../application/use-cases/sign-up";
import type { LogIn } from "../../application/use-cases/log-in";
import type { UserPayload } from "@siak/shared-types";
import { env } from "../../config/env";

export class AuthController {
  constructor(
    private signUpUseCase: SignUp,
    private logInUseCase: LogIn,
  ) {}

  async signup(req: Request, res: Response): Promise<void> {
    const { email, password, name, role } = req.body;

    const user = await this.signUpUseCase.execute({
      email,
      password,
      name,
      role,
    });

    res.status(201).json({
      success: true,
      message: "Sign up successful",
      data: user,
    });
  }

  async login(req: Request, res: Response): Promise<void> {
    const { email, password } = req.body;

    const { token, user } = await this.logInUseCase.execute(email, password);

    res.cookie("access_token", token, {
      httpOnly: true,
      secure: env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 86400,
      path: "/",
    });

    res.status(200).json({
      success: true,
      message: "Log in successful",
      data: user,
    });
  }

  async getMe(req: Request, res: Response): Promise<void> {
    const user = req.user as UserPayload | undefined;

    if (!user) {
      res.status(401).json({
        success: false,
        message: "Unauthorized",
        data: null,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Session retrieved successfully",
      data: {
        id: user.sub,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  }
}
