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
    data.email = data.email.trim().toLowerCase();
    data.name = data.name.trim();

    if (data.role !== Role.LECTURER && data.role !== Role.STUDENT) {
      throw new BadRequestException("Role must be LECTURER or STUDENT");
    }

    if (!data.email || !data.password || !data.name) {
      throw new BadRequestException("Email, password, and name are required");
    }

    if (data.name.length === 0) {
      throw new BadRequestException("Name cannot be empty");
    }

    if (data.password.length < 8 || data.password.length > 72) {
      throw new BadRequestException("Password must be 8-72 characters");
    }

    if (!EMAIL_REGEX.test(data.email)) {
      throw new BadRequestException("Invalid email format");
    }

    const existingUser = await this.userRepository.findByEmail(data.email);

    if (existingUser) {
      throw new ConflictException("Email already registered");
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
