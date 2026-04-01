import { User, type Role } from "../../domain/entities/user.entity";
import type { IUsersRepository } from "../ports/users-repository.interface";
import type { IPasswordHasher } from "../ports/password-hasher.interface";
import { ConflictException } from "../../domain/exceptions/conflict.exception";
import { BadRequestException } from "../../domain/exceptions/bad-request.exception";

export class SignUp {
  constructor(
    private userRepository: IUsersRepository,
    private passwordHasher: IPasswordHasher,
  ) {}

  async execute(data: {
    email: string;
    password: string;
    name: string;
    role: Role;
  }): Promise<Omit<User, "password">> {
    const existingUser = await this.userRepository.findByEmail(data.email);

    if (existingUser) {
      throw new ConflictException("Email already registered");
    }

    if (!data.email || !data.password || !data.name) {
      throw new BadRequestException("Email, password, and name are required");
    }

    const hashedPassword = await this.passwordHasher.hash(data.password);

    const user = new User(
      crypto.randomUUID(),
      data.email,
      hashedPassword,
      data.name,
      data.role,
      new Date(),
      new Date(),
    );

    return this.userRepository.save(user);
  }
}
