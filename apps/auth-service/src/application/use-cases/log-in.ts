import type { IUsersRepository } from "../ports/users-repository.interface";
import type { IPasswordHasher } from "../ports/password-hasher.interface";
import type { ITokenGenerator } from "../ports/token-generator.interface";
import { UnauthorizedException } from "../../domain/exceptions/unauthorized.exception";

export class LogIn {
  constructor(
    private userRepository: IUsersRepository,
    private passwordHasher: IPasswordHasher,
    private tokenGenerator: ITokenGenerator,
  ) {}

  async execute(email: string, password: string): Promise<string> {
    const user = await this.userRepository.authenticateByEmail(email);

    if (!user) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const isValidPassword = await this.passwordHasher.compare(
      password,
      user.password,
    );

    if (!isValidPassword) {
      throw new UnauthorizedException("Invalid credentials");
    }

    return this.tokenGenerator.generateAccessToken(user);
  }
}
