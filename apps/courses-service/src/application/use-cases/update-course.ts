import type { Course } from "../../domain/entities/course.entity";
import type { ICoursesRepository } from "../ports/courses-repository.interface";
import { NotFoundException } from "../../domain/exceptions/not-found.exception";
import { BadRequestException } from "../../domain/exceptions/bad-request.exception";

export class UpdateCourse {
  constructor(private courseRepository: ICoursesRepository) {}

  async execute(
    id: string,
    data: { name?: string; credits?: number },
  ): Promise<Course> {
    const course = await this.courseRepository.findById(id);

    if (!course) {
      throw new NotFoundException("Course not found");
    }

    if (data.credits !== undefined) {
      if (!Number.isInteger(data.credits) || data.credits < 0) {
        throw new BadRequestException("Credits must be a non-negative integer");
      }
    }

    const updatedCourse = await this.courseRepository.update(id, data);

    if (!updatedCourse) {
      throw new NotFoundException("Course not found");
    }

    return updatedCourse;
  }
}
