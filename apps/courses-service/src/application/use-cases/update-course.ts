import type { Course } from "../../domain/entities/course.entity";
import type { ICoursesRepository } from "../ports/courses-repository.interface";
import { NotFoundException } from "../../domain/exceptions/not-found.exception";
import { BadRequestException } from "../../domain/exceptions/bad-request.exception";
import { ForbiddenException } from "../../domain/exceptions/forbidden.exception";
import { ConflictException } from "../../domain/exceptions/conflict.exception";

export class UpdateCourse {
  constructor(private courseRepository: ICoursesRepository) {}

  async execute(
    id: string,
    lecturerId: string,
    data: { name?: string; code?: string; credits?: number; capacity?: number },
  ): Promise<Course> {
    const hasNoPayload =
      data.name === undefined &&
      data.code === undefined &&
      data.credits === undefined &&
      data.capacity === undefined;

    if (hasNoPayload) {
      throw new BadRequestException("At least one field must be provided");
    }

    const normalizedName =
      data.name !== undefined ? data.name.trim() : undefined;
    const normalizedCode =
      data.code !== undefined ? data.code.trim().toUpperCase() : undefined;

    if (normalizedName !== undefined && normalizedName.length === 0) {
      throw new BadRequestException("Name cannot be empty");
    }

    if (normalizedCode !== undefined && normalizedCode.length === 0) {
      throw new BadRequestException("Code cannot be empty");
    }

    if (data.credits !== undefined) {
      if (!Number.isInteger(data.credits) || data.credits < 0) {
        throw new BadRequestException("Credits must be a non-negative integer");
      }
    }

    if (data.capacity !== undefined) {
      if (!Number.isInteger(data.capacity) || data.capacity <= 0) {
        throw new BadRequestException("Capacity must be a positive integer");
      }
    }

    const existingCourse = await this.courseRepository.findById(id);

    if (!existingCourse) {
      throw new NotFoundException("Course not found");
    }

    if (existingCourse.createdBy !== lecturerId) {
      throw new ForbiddenException("Not authorized to modify this course");
    }

    if (normalizedCode && normalizedCode !== existingCourse.code) {
      const conflictCourse =
        await this.courseRepository.findByCode(normalizedCode);

      if (conflictCourse && conflictCourse.id !== existingCourse.id) {
        throw new ConflictException("Course code already exists");
      }
    }

    const updatedCourse = await this.courseRepository.update(id, {
      name: normalizedName,
      code: normalizedCode,
      credits: data.credits,
      capacity: data.capacity,
    });

    if (!updatedCourse) {
      throw new NotFoundException("Course not found");
    }

    return updatedCourse;
  }
}
