import { env } from "../../config/env";
import type { ICoursesRepository } from "../ports/courses-repository.interface";

export class GetMyEnrollments {
  constructor(private readonly courseRepository: ICoursesRepository) {}

  async execute(studentId: string): Promise<{
    maxCredits: number;
    totalCredits: number;
    courses: {
      id: string;
      name: string;
      code: string;
      credits: number;
      capacity: number;
      remainingQuota: number;
    }[];
  }> {
    const catalog = await this.courseRepository.findAllWithCatalog(studentId);

    const selectedCourses = catalog
      .filter((course) => course.isEnrolled)
      .map((course) => ({
        id: course.id,
        name: course.name,
        code: course.code,
        credits: course.credits,
        capacity: course.capacity,
        remainingQuota: course.remainingQuota,
      }));

    const totalCredits = selectedCourses.reduce(
      (sum, course) => sum + course.credits,
      0,
    );

    return {
      maxCredits: env.MAX_STUDENT_CREDITS,
      totalCredits,
      courses: selectedCourses,
    };
  }
}
