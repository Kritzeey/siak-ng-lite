import type { Request, Response } from "express";
import type { CreateCourse } from "../../application/use-cases/create-course";
import type { GetCourse } from "../../application/use-cases/get-course";
import type { ListCourses } from "../../application/use-cases/list-courses";
import type { UpdateCourse } from "../../application/use-cases/update-course";
import type { DeleteCourse } from "../../application/use-cases/delete-course";
import { ForbiddenException } from "../../domain/exceptions/forbidden.exception";

export class CourseController {
  constructor(
    private createCourseUseCase: CreateCourse,
    private getCourseUseCase: GetCourse,
    private listCoursesUseCase: ListCourses,
    private updateCourseUseCase: UpdateCourse,
    private deleteCourseUseCase: DeleteCourse,
  ) {}

  async create(req: Request, res: Response): Promise<void> {
    if (!req.user) {
      throw new ForbiddenException("User not authenticated");
    }

    const { name, code, credits } = req.body;
    const lecturerId = req.user.sub;

    const course = await this.createCourseUseCase.execute({
      name,
      code,
      credits,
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

  async list(_req: Request, res: Response): Promise<void> {
    const courses = await this.listCoursesUseCase.execute();

    res.status(200).json({
      success: true,
      data: courses,
    });
  }

  async update(req: Request, res: Response): Promise<void> {
    const id = req.params.id as string;
    const { name, credits } = req.body;

    const course = await this.updateCourseUseCase.execute(id, {
      name,
      credits,
    });

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: course,
    });
  }

  async delete(req: Request, res: Response): Promise<void> {
    const id = req.params.id as string;

    await this.deleteCourseUseCase.execute(id);

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  }
}
