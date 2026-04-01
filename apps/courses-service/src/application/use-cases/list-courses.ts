import type { Course } from "../../domain/entities/course.entity";
import type { ICoursesRepository } from "../ports/courses-repository.interface";

export class ListCourses {
  constructor(private courseRepository: ICoursesRepository) {}

  async execute(): Promise<Course[]> {
    return this.courseRepository.findAll();
  }
}
