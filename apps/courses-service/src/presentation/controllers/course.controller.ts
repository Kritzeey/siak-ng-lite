import type { Request, Response } from "express";
import type { CreateCourse } from "../../application/use-cases/create-course";
import type { GetCourse } from "../../application/use-cases/get-course";
import type { ListCourses } from "../../application/use-cases/list-courses";
import type { UpdateCourse } from "../../application/use-cases/update-course";
import type { DeleteCourse } from "../../application/use-cases/delete-course";
import { BadRequestException } from "../../domain/exceptions/bad-request.exception";

export class CourseController {
  constructor(
    private createCourseUseCase: CreateCourse,
    private getCourseUseCase: GetCourse,
    private listCoursesUseCase: ListCourses,
    private updateCourseUseCase: UpdateCourse,
    private deleteCourseUseCase: DeleteCourse,
  ) {}

  async create(req: Request, res: Response): Promise<void> {
    const { name, code, credits } = req.body;

    if (!name || !code || credits === undefined) {
      throw new BadRequestException("Name, code, and credits are required");
    }

    const course = await this.createCourseUseCase.execute({
      name,
      code,
      credits,
    });

    res.status(201).json({
      message: "Course created successfully",
      course,
    });
  }

  async get(req: Request, res: Response): Promise<void> {
    const id = req.params.id as string;

    const course = await this.getCourseUseCase.execute(id);

    res.status(200).json({
      course,
    });
  }

  async list(_req: Request, res: Response): Promise<void> {
    const courses = await this.listCoursesUseCase.execute();

    res.status(200).json({
      courses,
    });
  }

  async update(req: Request, res: Response): Promise<void> {
    const id = req.params.id as string;
    const { name, credits } = req.body;

    if (name === undefined && credits === undefined) {
      throw new BadRequestException(
        "At least one field (name or credits) is required",
      );
    }

    const course = await this.updateCourseUseCase.execute(id, {
      name,
      credits,
    });

    res.status(200).json({
      message: "Course updated successfully",
      course,
    });
  }

  async delete(req: Request, res: Response): Promise<void> {
    const id = req.params.id as string;

    await this.deleteCourseUseCase.execute(id);

    res.status(200).json({
      message: "Course deleted successfully",
    });
  }
}
