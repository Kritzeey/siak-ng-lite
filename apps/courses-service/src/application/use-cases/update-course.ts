import type { Course } from "../../domain/entities/course.entity";
import type { ICoursesRepository } from "../ports/courses-repository.interface";
import { NotFoundException } from "../../domain/exceptions/not-found.exception";
import { BadRequestException } from "../../domain/exceptions/bad-request.exception";
import { ForbiddenException } from "../../domain/exceptions/forbidden.exception";

export class UpdateCourse {
  constructor(private courseRepository: ICoursesRepository) {}

  async execute(
    id: string,
    lecturerId: string,
    data: { name?: string; credits?: number },
  ): Promise<Course> {
    if (data.name !== undefined && data.name.trim().length === 0) {
      throw new BadRequestException("Name cannot be empty");
    }

    if (data.credits !== undefined) {
      if (!Number.isInteger(data.credits) || data.credits < 0) {
        throw new BadRequestException("Credits must be a non-negative integer");
      }
    }

    const existingCourse = await this.courseRepository.findById(id);

    if (!existingCourse) {
      throw new NotFoundException("Course not found");
    }

    if (existingCourse.createdBy !== lecturerId) {
      throw new ForbiddenException("Not authorized to modify this course");
    }

    const updatedCourse = await this.courseRepository.update(id, data);

    if (!updatedCourse) {
      throw new NotFoundException("Course not found");
    }

    return updatedCourse;
  }
}
