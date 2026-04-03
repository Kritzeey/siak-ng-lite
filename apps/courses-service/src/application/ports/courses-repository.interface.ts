import type { Course } from "../../domain/entities/course.entity";

export interface CourseCatalogItem {
  id: string;
  name: string;
  code: string;
  credits: number;
  capacity: number;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  enrolledCount: number;
  remainingQuota: number;
  isEnrolled: boolean;
}

export interface CourseEnrollmentStudent {
  studentId: string;
  enrolledAt: Date;
}

export interface ICoursesRepository {
  findById(id: string): Promise<Course | null>;
  findByCode(code: string): Promise<Course | null>;
  findAll(): Promise<Course[]>;
  findAllWithCatalog(studentId?: string): Promise<CourseCatalogItem[]>;
  save(course: Course, createdBy: string): Promise<Course>;
  update(
    id: string,
    data: { name?: string; code?: string; credits?: number; capacity?: number },
  ): Promise<Course | null>;
  delete(id: string): Promise<boolean>;
  isStudentEnrolled(courseId: string, studentId: string): Promise<boolean>;
  countEnrollmentsByCourse(courseId: string): Promise<number>;
  enrollStudentInCourse(courseId: string, studentId: string): Promise<void>;
  dropStudentFromCourse(courseId: string, studentId: string): Promise<boolean>;
  getStudentTotalCredits(studentId: string): Promise<number>;
  listCourseEnrollmentStudents(
    courseId: string,
  ): Promise<CourseEnrollmentStudent[]>;
}
