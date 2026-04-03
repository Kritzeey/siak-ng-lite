import { baseFetch } from "./client";
import type {
  CourseCatalogItem,
  CourseEnrollments,
  MyEnrollments,
  UpsertCourseRequest,
} from "../types/courses";

const API_BASE = `${import.meta.env.VITE_API_GATEWAY_URL}/v1/courses`;

export async function listCourses(): Promise<CourseCatalogItem[]> {
  return baseFetch<CourseCatalogItem[]>(API_BASE);
}

export async function enrollCourse(courseId: string): Promise<void> {
  await baseFetch(`${API_BASE}/${courseId}/enroll`, {
    method: "POST",
  });
}

export async function dropCourse(courseId: string): Promise<void> {
  await baseFetch(`${API_BASE}/${courseId}/enroll`, {
    method: "DELETE",
  });
}

export async function getMyEnrollments(): Promise<MyEnrollments> {
  return baseFetch<MyEnrollments>(`${API_BASE}/enrollments/me`);
}

export async function getCourseEnrollments(
  courseId: string,
): Promise<CourseEnrollments> {
  return baseFetch<CourseEnrollments>(`${API_BASE}/${courseId}/enrollments`);
}

export async function createCourse(
  payload: UpsertCourseRequest,
): Promise<CourseCatalogItem> {
  return baseFetch<CourseCatalogItem>(API_BASE, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateCourse(
  courseId: string,
  payload: Partial<UpsertCourseRequest>,
): Promise<CourseCatalogItem> {
  return baseFetch<CourseCatalogItem>(`${API_BASE}/${courseId}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export async function deleteCourse(courseId: string): Promise<void> {
  await baseFetch(`${API_BASE}/${courseId}`, {
    method: "DELETE",
  });
}
