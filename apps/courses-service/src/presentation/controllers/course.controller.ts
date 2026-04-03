import type { Request, Response } from "express";
import type { CreateCourse } from "../../application/use-cases/create-course";
import type { GetCourse } from "../../application/use-cases/get-course";
import type { ListCourses } from "../../application/use-cases/list-courses";
import type { UpdateCourse } from "../../application/use-cases/update-course";
import type { DeleteCourse } from "../../application/use-cases/delete-course";
import { ForbiddenException } from "../../domain/exceptions/forbidden.exception";
import { Role, type UserPayload } from "@siak/shared-types";
import type { EnrollCourse } from "../../application/use-cases/enroll-course";
import type { DropCourse } from "../../application/use-cases/drop-course";
import type { GetMyEnrollments } from "../../application/use-cases/get-my-enrollments";
import type { GetCourseEnrollments } from "../../application/use-cases/get-course-enrollments";

export class CourseController {
  constructor(
    private createCourseUseCase: CreateCourse,
    private getCourseUseCase: GetCourse,
    private listCoursesUseCase: ListCourses,
    private updateCourseUseCase: UpdateCourse,
    private deleteCourseUseCase: DeleteCourse,
    private enrollCourseUseCase: EnrollCourse,
    private dropCourseUseCase: DropCourse,
    private getMyEnrollmentsUseCase: GetMyEnrollments,
    private getCourseEnrollmentsUseCase: GetCourseEnrollments,
  ) {}

  async create(req: Request, res: Response): Promise<void> {
    const user = req.user as UserPayload | undefined;

    if (!user) {
      throw new ForbiddenException("User not authenticated");
    }

    const { name, code, credits } = req.body;
    const { capacity } = req.body;
    const lecturerId = user.sub;

    const course = await this.createCourseUseCase.execute({
      name,
      code,
      credits,
      capacity,
      lecturerId,
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: course,
    });
  }

  async get(req: Request, res: Response): Promise<void> {
    const id = req.params.id as string;

    const course = await this.getCourseUseCase.execute(id);

    res.status(200).json({
      success: true,
      message: "Course retrieved successfully",
      data: course,
    });
  }

  async list(req: Request, res: Response): Promise<void> {
    const user = req.user as UserPayload | undefined;

    const studentId = user?.role === Role.STUDENT ? user.sub : undefined;

    const courses = await this.listCoursesUseCase.execute(studentId);

    res.status(200).json({
      success: true,
      data: courses,
    });
  }

  async enroll(req: Request, res: Response): Promise<void> {
    const user = req.user as UserPayload | undefined;

    if (!user) {
      throw new ForbiddenException("User not authenticated");
    }

    await this.enrollCourseUseCase.execute(req.params.id as string, user.sub);

    res.status(200).json({
      success: true,
      message: "Course enrolled successfully",
    });
  }

  async drop(req: Request, res: Response): Promise<void> {
    const user = req.user as UserPayload | undefined;

    if (!user) {
      throw new ForbiddenException("User not authenticated");
    }

    await this.dropCourseUseCase.execute(req.params.id as string, user.sub);

    res.status(200).json({
      success: true,
      message: "Course dropped successfully",
    });
  }

  async getMyEnrollments(req: Request, res: Response): Promise<void> {
    const user = req.user as UserPayload | undefined;

    if (!user) {
      throw new ForbiddenException("User not authenticated");
    }

    const enrollments = await this.getMyEnrollmentsUseCase.execute(user.sub);

    res.status(200).json({
      success: true,
      data: enrollments,
    });
  }

  async getCourseEnrollments(req: Request, res: Response): Promise<void> {
    const user = req.user as UserPayload | undefined;

    if (!user) {
      throw new ForbiddenException("User not authenticated");
    }

    const enrollments = await this.getCourseEnrollmentsUseCase.execute(
      req.params.id as string,
      user.sub,
    );

    res.status(200).json({
      success: true,
      data: enrollments,
    });
  }

  async update(req: Request, res: Response): Promise<void> {
    const user = req.user as UserPayload | undefined;

    if (!user) {
      throw new ForbiddenException("User not authenticated");
    }

    const id = req.params.id as string;
    const { name, code, credits, capacity } = req.body;

    const course = await this.updateCourseUseCase.execute(id, user.sub, {
      name,
      code,
      credits,
      capacity,
    });

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: course,
    });
  }

  async delete(req: Request, res: Response): Promise<void> {
    const user = req.user as UserPayload | undefined;

    if (!user) {
      throw new ForbiddenException("User not authenticated");
    }

    const id = req.params.id as string;

    await this.deleteCourseUseCase.execute(id, user.sub);

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  }
}
