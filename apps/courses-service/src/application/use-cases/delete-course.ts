import type { ICoursesRepository } from "../ports/courses-repository.interface";
import { NotFoundException } from "../../domain/exceptions/not-found.exception";

export class DeleteCourse {
  constructor(private courseRepository: ICoursesRepository) {}

  async execute(id: string): Promise<void> {
    const course = await this.courseRepository.findById(id);

    if (!course) {
      throw new NotFoundException("Course not found");
    }

    await this.courseRepository.delete(id);
  }
}
