import type { Request, Response } from "express";
import type { SignUp } from "../../application/use-cases/sign-up";
import type { LogIn } from "../../application/use-cases/log-in";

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

    const token = await this.logInUseCase.execute(email, password);

    res.status(200).json({
      success: true,
      message: "Log in successful",
      data: { token },
    });
  }

  async getMe(req: Request, res: Response): Promise<void> {
    const user = req.user;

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
