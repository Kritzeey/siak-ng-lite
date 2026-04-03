import type { Course } from "../../domain/entities/course.entity";

export interface ICoursesRepository {
  findById(id: string): Promise<Course | null>;
  findByCode(code: string): Promise<Course | null>;
  findAll(): Promise<Course[]>;
  save(course: Course, createdBy: string): Promise<Course>;
  update(
    id: string,
    data: { name?: string; code?: string; credits?: number },
  ): Promise<Course | null>;
  delete(id: string): Promise<boolean>;
}
