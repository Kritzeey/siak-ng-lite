import type { Course } from "../../domain/entities/course.entity";
import type { ICoursesRepository } from "../ports/courses-repository.interface";
import { NotFoundException } from "../../domain/exceptions/not-found.exception";

export class GetCourse {
  constructor(private courseRepository: ICoursesRepository) {}

  async execute(id: string): Promise<Course> {
    const course = await this.courseRepository.findById(id);

    if (!course) {
      throw new NotFoundException("Course not found");
    }

    return course;
  }
}
