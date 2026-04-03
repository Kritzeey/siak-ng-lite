import { NotFoundException } from "../../domain/exceptions/not-found.exception";
import type { ICoursesRepository } from "../ports/courses-repository.interface";

export class DropCourse {
  constructor(private readonly courseRepository: ICoursesRepository) {}

  async execute(courseId: string, studentId: string): Promise<void> {
    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new NotFoundException("Course not found");
    }

    const deleted = await this.courseRepository.dropStudentFromCourse(
      courseId,
      studentId,
    );

    if (!deleted) {
      throw new NotFoundException("Enrollment not found");
    }
  }
}
