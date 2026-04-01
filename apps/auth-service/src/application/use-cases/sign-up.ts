import { User, Role } from "../../domain/entities/user.entity";
import { IUsersRepository } from "../ports/users-repository.interface";
import { IPasswordHasher } from "../ports/password-hasher.interface";
import { ConflictException } from "../../domain/exceptions/conflict.exception";
import { BadRequestException } from "../../domain/exceptions/bad-request.exception";

export class SignUp {
  constructor(
    private readonly userRepository: IUsersRepository,
    private readonly passwordHasher: IPasswordHasher,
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

    const savedUser = await this.userRepository.save(user);

    return User.create({
      id: savedUser.id,
      email: savedUser.email,
      password: savedUser.password,
      name: savedUser.name,
      role: savedUser.role,
      createdAt: savedUser.createdAt,
      updatedAt: savedUser.updatedAt,
    });
  }
}
