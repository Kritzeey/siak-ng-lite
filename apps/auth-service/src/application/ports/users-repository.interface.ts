import type { User, Role } from "../../domain/entities/user.entity";

export interface IUsersRepository {
  findById(id: string): Promise<Omit<User, "password"> | null>;
  findByEmail(email: string): Promise<Omit<User, "password"> | null>;
  save(user: User): Promise<Omit<User, "password">>;
  update(
    id: string,
    data: { email?: string; password?: string; name?: string; role?: Role },
  ): Promise<Omit<User, "password"> | null>;
  delete(id: string): Promise<boolean>;
  authenticateByEmail(email: string): Promise<User | null>;
}
