import { and, eq, sql } from "drizzle-orm";
import { db } from "../database/drizzle";
import { courses, enrollments } from "../database/schema/courses.schema";
import { Course } from "../../domain/entities/course.entity";
import type {
  CourseCatalogItem,
  CourseEnrollmentStudent,
  ICoursesRepository,
} from "../../application/ports/courses-repository.interface";

export class DrizzleCourseRepository implements ICoursesRepository {
  async findById(id: string): Promise<Course | null> {
    const result = await db.select().from(courses).where(eq(courses.id, id));

    if (!result.length) return null;

    return Course.create({
      id: result[0].id,
      name: result[0].name,
      code: result[0].code,
      credits: result[0].credits,
      capacity: result[0].capacity,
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
      capacity: result[0].capacity,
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
        capacity: row.capacity,
        createdBy: row.createdBy,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
      }),
    );
  }

  async findAllWithCatalog(studentId?: string): Promise<CourseCatalogItem[]> {
    const catalog = await db
      .select({
        id: courses.id,
        name: courses.name,
        code: courses.code,
        credits: courses.credits,
        capacity: courses.capacity,
        createdBy: courses.createdBy,
        createdAt: courses.createdAt,
        updatedAt: courses.updatedAt,
        enrolledCount:
          sql<number>`COALESCE(COUNT(${enrollments.id}), 0)::int`.as(
            "enrolledCount",
          ),
        isEnrolled: studentId
          ? sql<boolean>`EXISTS (
              SELECT 1 FROM ${enrollments} e2
              WHERE e2.course_id = ${courses.id}
              AND e2.student_id = ${studentId}
            )`.as("isEnrolled")
          : sql<boolean>`false`.as("isEnrolled"),
      })
      .from(courses)
      .leftJoin(enrollments, eq(courses.id, enrollments.courseId))
      .groupBy(courses.id)
      .orderBy(courses.createdAt);

    return catalog.map((course) => {
      const remainingQuota = Math.max(
        course.capacity - course.enrolledCount,
        0,
      );

      return {
        ...course,
        remainingQuota,
      };
    });
  }

  async save(course: Course, createdBy: string): Promise<Course> {
    const [result] = await db
      .insert(courses)
      .values({
        name: course.name,
        code: course.code,
        credits: course.credits,
        capacity: course.capacity,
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
      capacity: result.capacity,
      createdBy: result.createdBy,
      createdAt: result.createdAt,
      updatedAt: result.updatedAt,
    });
  }

  async update(
    id: string,
    data: { name?: string; code?: string; credits?: number; capacity?: number },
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
      capacity: result.capacity,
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

  async isStudentEnrolled(
    courseId: string,
    studentId: string,
  ): Promise<boolean> {
    const result = await db
      .select({ id: enrollments.id })
      .from(enrollments)
      .where(
        and(
          eq(enrollments.courseId, courseId),
          eq(enrollments.studentId, studentId),
        ),
      );

    return result.length > 0;
  }

  async countEnrollmentsByCourse(courseId: string): Promise<number> {
    const [result] = await db
      .select({
        count: sql<number>`COALESCE(COUNT(${enrollments.id}), 0)::int`,
      })
      .from(enrollments)
      .where(eq(enrollments.courseId, courseId));

    return result?.count ?? 0;
  }

  async enrollStudentInCourse(
    courseId: string,
    studentId: string,
  ): Promise<void> {
    await db.insert(enrollments).values({
      studentId,
      courseId,
      createdAt: new Date(),
    });
  }

  async dropStudentFromCourse(
    courseId: string,
    studentId: string,
  ): Promise<boolean> {
    const [deleted] = await db
      .delete(enrollments)
      .where(
        and(
          eq(enrollments.courseId, courseId),
          eq(enrollments.studentId, studentId),
        ),
      )
      .returning({ id: enrollments.id });

    return !!deleted;
  }

  async getStudentTotalCredits(studentId: string): Promise<number> {
    const [result] = await db
      .select({
        total: sql<number>`COALESCE(SUM(${courses.credits}), 0)::int`,
      })
      .from(enrollments)
      .innerJoin(courses, eq(enrollments.courseId, courses.id))
      .where(eq(enrollments.studentId, studentId));

    return result?.total ?? 0;
  }

  async listCourseEnrollmentStudents(
    courseId: string,
  ): Promise<CourseEnrollmentStudent[]> {
    const result = await db
      .select({
        studentId: enrollments.studentId,
        enrolledAt: enrollments.createdAt,
      })
      .from(enrollments)
      .where(eq(enrollments.courseId, courseId))
      .orderBy(enrollments.createdAt);

    return result;
  }
}
