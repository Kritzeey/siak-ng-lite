import type { Request, Response } from "express";
import type { SignUp } from "../../application/use-cases/sign-up";
import type { LogIn } from "../../application/use-cases/log-in";
import { BadRequestException } from "../../domain/exceptions/bad-request.exception";

export class AuthController {
  constructor(
    private signUpUseCase: SignUp,
    private logInUseCase: LogIn,
  ) {}

  async signup(req: Request, res: Response): Promise<void> {
    const { email, password, name, role } = req.body;

    if (!email || !password || !name || !role) {
      throw new BadRequestException(
        "Email, password, name, and role are required",
      );
    }

    const user = await this.signUpUseCase.execute({
      email,
      password,
      name,
      role,
    });

    res.status(201).json({
      message: "Sign up successful",
      user,
    });
  }

  async login(req: Request, res: Response): Promise<void> {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new BadRequestException("Email and password are required");
    }

    const token = await this.logInUseCase.execute(email, password);

    res.status(200).json({
      message: "Log in successful",
      token,
    });
  }
}
