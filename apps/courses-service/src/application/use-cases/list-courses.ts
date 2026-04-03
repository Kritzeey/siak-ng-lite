import type {
  CourseCatalogItem,
  ICoursesRepository,
} from "../ports/courses-repository.interface";

export class ListCourses {
  constructor(private courseRepository: ICoursesRepository) {}

  async execute(studentId?: string): Promise<CourseCatalogItem[]> {
    return this.courseRepository.findAllWithCatalog(studentId);
  }
}
