import { Role, User } from "../../domain/entities/user.entity";

export interface IUsersRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  save(user: User): Promise<User>;
  update(
    id: string,
    data: { email?: string; password?: string; name?: string },
  ): Promise<User | null>;
  delete(id: string): Promise<boolean>;
}
