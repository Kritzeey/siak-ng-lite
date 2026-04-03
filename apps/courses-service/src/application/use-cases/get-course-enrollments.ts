import { ForbiddenException } from "../../domain/exceptions/forbidden.exception";
import { NotFoundException } from "../../domain/exceptions/not-found.exception";
import type { ICoursesRepository } from "../ports/courses-repository.interface";

export class GetCourseEnrollments {
  constructor(private readonly courseRepository: ICoursesRepository) {}

  async execute(
    courseId: string,
    lecturerId: string,
  ): Promise<{
    courseId: string;
    students: { studentId: string; enrolledAt: Date }[];
  }> {
    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new NotFoundException("Course not found");
    }

    if (course.createdBy !== lecturerId) {
      throw new ForbiddenException("Not authorized to view this course");
    }

    const students =
      await this.courseRepository.listCourseEnrollmentStudents(courseId);

    return {
      courseId,
      students,
    };
  }
}
