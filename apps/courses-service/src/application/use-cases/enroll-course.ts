import { env } from "../../config/env";
import { AlreadyEnrolledException } from "../../domain/exceptions/already-enrolled.exception";
import { CourseCapacityExceededException } from "../../domain/exceptions/course-capacity-exceeded.exception";
import { CreditLimitExceededException } from "../../domain/exceptions/credit-limit-exceeded.exception";
import { NotFoundException } from "../../domain/exceptions/not-found.exception";
import type { ICoursesRepository } from "../ports/courses-repository.interface";

export class EnrollCourse {
  constructor(private readonly courseRepository: ICoursesRepository) {}

  async execute(courseId: string, studentId: string): Promise<void> {
    const course = await this.courseRepository.findById(courseId);

    if (!course) {
      throw new NotFoundException("Course not found");
    }

    const isAlreadyEnrolled = await this.courseRepository.isStudentEnrolled(
      courseId,
      studentId,
    );

    if (isAlreadyEnrolled) {
      throw new AlreadyEnrolledException("Student is already enrolled");
    }

    const enrolledCount =
      await this.courseRepository.countEnrollmentsByCourse(courseId);

    if (enrolledCount >= course.capacity) {
      throw new CourseCapacityExceededException(
        "Course quota has been reached",
      );
    }

    const totalCredits =
      await this.courseRepository.getStudentTotalCredits(studentId);

    if (totalCredits + course.credits > env.MAX_STUDENT_CREDITS) {
      throw new CreditLimitExceededException(
        `Credit limit exceeded. Maximum allowed is ${env.MAX_STUDENT_CREDITS} SKS`,
      );
    }

    try {
      await this.courseRepository.enrollStudentInCourse(courseId, studentId);
    } catch {
      throw new AlreadyEnrolledException("Student is already enrolled");
    }

    const updatedCount =
      await this.courseRepository.countEnrollmentsByCourse(courseId);

    if (updatedCount > course.capacity) {
      await this.courseRepository.dropStudentFromCourse(courseId, studentId);
      throw new CourseCapacityExceededException(
        "Course quota has been reached",
      );
    }
  }
}
