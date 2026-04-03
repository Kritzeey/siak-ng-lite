import { eq } from "drizzle-orm";
import { db } from "../database/drizzle";
import { courses } from "../database/schema/courses.schema";
import { Course } from "../../domain/entities/course.entity";
import type { ICoursesRepository } from "../../application/ports/courses-repository.interface";

export class DrizzleCourseRepository implements ICoursesRepository {
  async findById(id: string): Promise<Course | null> {
    const result = await db.select().from(courses).where(eq(courses.id, id));

    if (!result.length) return null;

    return Course.create({
      id: result[0].id,
      name: result[0].name,
      code: result[0].code,
      credits: result[0].credits,
      createdBy: result[0].createdBy,
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    });
  }

  async findByCode(code: string): Promise<Course | null> {
    const result = await db
      .select()
      .from(courses)
      .where(eq(courses.code, code));

    if (!result.length) return null;

    return Course.create({
      id: result[0].id,
      name: result[0].name,
      code: result[0].code,
      credits: result[0].credits,
      createdBy: result[0].createdBy,
      createdAt: result[0].createdAt,
      updatedAt: result[0].updatedAt,
    });
  }

  async findAll(): Promise<Course[]> {
    const result = await db.select().from(courses);

    return result.map((row) =>
      Course.create({
        id: row.id,
        name: row.name,
        code: row.code,
        credits: row.credits,
        createdBy: row.createdBy,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
      }),
    );
  }

  async save(course: Course, createdBy: string): Promise<Course> {
    const [result] = await db
      .insert(courses)
      .values({
        name: course.name,
        code: course.code,
        credits: course.credits,
        createdBy: createdBy,
        createdAt: course.createdAt,
        updatedAt: course.updatedAt,
      })
      .returning();

    return Course.create({
      id: result.id,
      name: result.name,
      code: result.code,
      credits: result.credits,
      createdBy: result.createdBy,
      createdAt: result.createdAt,
      updatedAt: result.updatedAt,
    });
  }

  async update(
    id: string,
    data: { name?: string; code?: string; credits?: number },
  ): Promise<Course | null> {
    const [result] = await db
      .update(courses)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(courses.id, id))
      .returning();

    if (!result) return null;

    return Course.create({
      id: result.id,
      name: result.name,
      code: result.code,
      credits: result.credits,
      createdBy: result.createdBy,
      createdAt: result.createdAt,
      updatedAt: result.updatedAt,
    });
  }

  async delete(id: string): Promise<boolean> {
    const [result] = await db
      .delete(courses)
      .where(eq(courses.id, id))
      .returning();

    return !!result;
  }
}
