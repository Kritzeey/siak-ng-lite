import { eq } from "drizzle-orm";
import { db } from "../database/drizzle";
import { users } from "../database/schema/users.schema";
import { User, type Role } from "../../domain/entities/user.entity";
import type { IUsersRepository } from "../../application/ports/users-repository.interface";

export class DrizzleUserRepository implements IUsersRepository {
  async findById(id: string): Promise<Omit<User, "password"> | null> {
    const result = await db.select().from(users).where(eq(users.id, id));

    if (!result.length) return null;

    return User.create({
      id: result[0].id,
      email: result[0].email,
      password: result[0].password,
      name: result[0].name,
      role: result[0].role as Role,
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    });
  }

  async findByEmail(email: string): Promise<Omit<User, "password"> | null> {
    const result = await db.select().from(users).where(eq(users.email, email));

    if (!result.length) return null;

    return User.create({
      id: result[0].id,
      email: result[0].email,
      password: result[0].password,
      name: result[0].name,
      role: result[0].role as Role,
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    });
  }

  async save(user: User): Promise<Omit<User, "password">> {
    const [result] = await db
      .insert(users)
      .values({
        email: user.email,
        password: user.password,
        name: user.name,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      })
      .returning();

    return User.create({
      id: result.id,
      email: result.email,
      password: result.password,
      name: result.name,
      role: result.role as Role,
      createdAt: result.createdAt,
      updatedAt: result.updatedAt,
    });
  }

  async update(
    id: string,
    data: { email?: string; password?: string; name?: string; role?: Role },
  ): Promise<Omit<User, "password"> | null> {
    const [result] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();

    if (!result) return null;

    return User.create({
      id: result.id,
      email: result.email,
      password: result.password,
      name: result.name,
      role: result.role as Role,
      createdAt: result.createdAt,
      updatedAt: result.updatedAt,
    });
  }

  async delete(id: string): Promise<boolean> {
    const [result] = await db.delete(users).where(eq(users.id, id)).returning();

    return !!result;
  }

  async authenticateByEmail(email: string): Promise<User | null> {
    const result = await db.select().from(users).where(eq(users.email, email));

    if (!result.length) return null;

    return new User(
      result[0].id,
      result[0].email,
      result[0].password,
      result[0].name,
      result[0].role as Role,
      result[0].createdAt,
      result[0].updatedAt,
    );
  }
}
