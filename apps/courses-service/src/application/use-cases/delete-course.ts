import type { ICoursesRepository } from "../ports/courses-repository.interface";
import { NotFoundException } from "../../domain/exceptions/not-found.exception";
import { ForbiddenException } from "../../domain/exceptions/forbidden.exception";

export class DeleteCourse {
  constructor(private courseRepository: ICoursesRepository) {}

  async execute(id: string, lecturerId: string): Promise<void> {
    const course = await this.courseRepository.findById(id);

    if (!course) {
      throw new NotFoundException("Course not found");
    }

    if (course.createdBy !== lecturerId) {
      throw new ForbiddenException("Not authorized to delete this course");
    }

    await this.courseRepository.delete(id);
  }
}
