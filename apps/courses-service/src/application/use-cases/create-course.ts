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
    capacity: number;
    lecturerId: string;
  }): Promise<Course> {
    const name = typeof data.name === "string" ? data.name.trim() : "";
    const code =
      typeof data.code === "string" ? data.code.trim().toUpperCase() : "";
    const lecturerId =
      typeof data.lecturerId === "string" ? data.lecturerId.trim() : "";

    if (!name) {
      throw new BadRequestException("Name cannot be empty");
    }
    if (!code) {
      throw new BadRequestException("Code cannot be empty");
    }
    if (!lecturerId) {
      throw new BadRequestException("Lecturer ID is required");
    }
    if (data.credits === undefined) {
      throw new BadRequestException("Credits is required");
    }

    if (data.capacity === undefined) {
      throw new BadRequestException("Capacity is required");
    }

    if (!Number.isInteger(data.credits) || data.credits < 0) {
      throw new BadRequestException("Credits must be a non-negative integer");
    }

    if (!Number.isInteger(data.capacity) || data.capacity <= 0) {
      throw new BadRequestException("Capacity must be a positive integer");
    }

    const existingCourse = await this.courseRepository.findByCode(code);

    if (existingCourse) {
      throw new ConflictException("Course code already exists");
    }

    const course = Course.create({
      id: crypto.randomUUID(),
      name,
      code,
      credits: data.credits,
      capacity: data.capacity,
      createdBy: lecturerId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return this.courseRepository.save(course, lecturerId);
  }
}
