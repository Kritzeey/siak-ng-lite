import { User, Role } from "../../domain/entities/user.entity";
import type { IUsersRepository } from "../ports/users-repository.interface";
import type { IPasswordHasher } from "../ports/password-hasher.interface";
import { ConflictException } from "../../domain/exceptions/conflict.exception";
import { BadRequestException } from "../../domain/exceptions/bad-request.exception";

const EMAIL_REGEX =
  /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/;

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
    const email =
      typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
    const password = typeof data.password === "string" ? data.password : "";
    const name = typeof data.name === "string" ? data.name.trim() : "";

    if (data.role !== Role.LECTURER && data.role !== Role.STUDENT) {
      throw new BadRequestException("Role must be LECTURER or STUDENT");
    }

    if (!email || !password || !name) {
      throw new BadRequestException("Email, password, and name are required");
    }

    if (password.length < 8 || password.length > 72) {
      throw new BadRequestException("Password must be 8-72 characters");
    }

    if (!EMAIL_REGEX.test(email)) {
      throw new BadRequestException("Invalid email format");
    }

    const existingUser = await this.userRepository.findByEmail(email);

    if (existingUser) {
      throw new ConflictException("Email already registered");
    }

    const hashedPassword = await this.passwordHasher.hash(password);

    const user = new User(
      crypto.randomUUID(),
      email,
      hashedPassword,
      name,
      data.role,
      new Date(),
      new Date(),
    );

    return this.userRepository.save(user);
  }
}
