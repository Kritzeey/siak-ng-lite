import { Course } from "../../domain/entities/course.entity";
import type { ICoursesRepository } from "../ports/courses-repository.interface";
import { ConflictException } from "../../domain/exceptions/conflict.exception";
import { BadRequestException } from "../../domain/exceptions/bad-request.exception";

export class CreateCourse {
  constructor(private courseRepository: ICoursesRepository) {}

  async execute(data: {
    name: string;
    code: string;
    credits: number;
  }): Promise<Course> {
    const existingCourse = await this.courseRepository.findByCode(data.code);

    if (existingCourse) {
      throw new ConflictException("Course code already exists");
    }

    if (!data.name || !data.code || data.credits === undefined) {
      throw new BadRequestException("Name, code, and credits are required");
    }

    if (!Number.isInteger(data.credits) || data.credits < 0) {
      throw new BadRequestException("Credits must be a non-negative integer");
    }

    const course = Course.create({
      id: crypto.randomUUID(),
      name: data.name,
      code: data.code,
      credits: data.credits,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return this.courseRepository.save(course);
  }
}
