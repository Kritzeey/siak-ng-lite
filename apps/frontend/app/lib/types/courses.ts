export type CourseCatalogItem = {
  id: string;
  name: string;
  code: string;
  credits: number;
  capacity: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  enrolledCount: number;
  remainingQuota: number;
  isEnrolled: boolean;
};

export type MyEnrollments = {
  maxCredits: number;
  totalCredits: number;
  courses: {
    id: string;
    name: string;
    code: string;
    credits: number;
    capacity: number;
    remainingQuota: number;
  }[];
};

export type CourseEnrollments = {
  courseId: string;
  students: {
    studentId: string;
    enrolledAt: string;
  }[];
};

export type UpsertCourseRequest = {
  name: string;
  code: string;
  credits: number;
  capacity: number;
};
