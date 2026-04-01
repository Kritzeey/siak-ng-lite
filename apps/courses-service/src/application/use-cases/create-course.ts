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
    lecturerId: string;
  }): Promise<Course> {
    data.name = data.name.trim();
    data.code = data.code.trim().toUpperCase();

    if (!data.name || data.name.length === 0) {
      throw new BadRequestException("Name cannot be empty");
    }
    if (!data.code || data.code.length === 0) {
      throw new BadRequestException("Code cannot be empty");
    }
    if (data.credits === undefined) {
      throw new BadRequestException("Credits is required");
    }

    if (!Number.isInteger(data.credits) || data.credits < 0) {
      throw new BadRequestException("Credits must be a non-negative integer");
    }

    const existingCourse = await this.courseRepository.findByCode(data.code);

    if (existingCourse) {
      throw new ConflictException("Course code already exists");
    }

    const course = Course.create({
      id: crypto.randomUUID(),
      name: data.name,
      code: data.code,
      credits: data.credits,
      createdBy: data.lecturerId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return this.courseRepository.save(course, data.lecturerId);
  }
}
