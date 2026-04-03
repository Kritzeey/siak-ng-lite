import { useCallback, useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  createCourse,
  deleteCourse,
  getCourseEnrollments,
  listCourses,
  updateCourse,
} from "~/lib/api/courses";
import { ApiError } from "~/lib/api/client";
import type {
  CourseCatalogItem,
  CourseEnrollments,
  UpsertCourseRequest,
} from "~/lib/types/courses";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

type LecturerDashboardProps = {
  lecturerId: string;
};

export function LecturerDashboard({ lecturerId }: LecturerDashboardProps) {
  const [courses, setCourses] = useState<CourseCatalogItem[]>([]);
  const [selected, setSelected] = useState<CourseEnrollments | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    code: "",
    credits: "",
    capacity: "",
  });

  const refreshCourses = useCallback(async (): Promise<void> => {
    const allCourses = await listCourses();
    const ownedCourses = allCourses.filter(
      (course) => course.createdBy === lecturerId,
    );
    setCourses(ownedCourses);
  }, [lecturerId]);

  useEffect(() => {
    void (async () => {
      try {
        await refreshCourses();
      } finally {
        setIsLoading(false);
      }
    })();
  }, [refreshCourses]);

  const resetForm = (): void => {
    setEditingCourseId(null);
    setForm({
      name: "",
      code: "",
      credits: "",
      capacity: "",
    });
  };

  const mapFormToPayload = (): UpsertCourseRequest => {
    return {
      name: form.name,
      code: form.code,
      credits: Number(form.credits),
      capacity: Number(form.capacity),
    };
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    const payload = mapFormToPayload();

    if (
      payload.name.trim().length === 0 ||
      payload.code.trim().length === 0 ||
      !Number.isInteger(payload.credits) ||
      payload.credits < 0 ||
      !Number.isInteger(payload.capacity) ||
      payload.capacity <= 0
    ) {
      toast.error("Please provide valid name, code, credits, and capacity.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (editingCourseId) {
        await updateCourse(editingCourseId, payload);
        toast.success("Course updated successfully.");
      } else {
        await createCourse(payload);
        toast.success("Course created successfully.");
      }

      await refreshCourses();
      resetForm();
    } catch (error) {
      if (error instanceof ApiError) {
        toast.error(error.message);
        return;
      }

      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (course: CourseCatalogItem): void => {
    setEditingCourseId(course.id);
    setForm({
      name: course.name,
      code: course.code,
      credits: String(course.credits),
      capacity: String(course.capacity),
    });
  };

  const handleDelete = async (courseId: string): Promise<void> => {
    const accepted = window.confirm("Delete this course?");

    if (!accepted) {
      return;
    }

    try {
      await deleteCourse(courseId);
      await refreshCourses();
      if (editingCourseId === courseId) {
        resetForm();
      }
      toast.success("Course deleted successfully.");
    } catch (error) {
      if (error instanceof ApiError) {
        toast.error(error.message);
        return;
      }

      throw error;
    }
  };

  const handleViewStudents = async (courseId: string): Promise<void> => {
    const enrollments = await getCourseEnrollments(courseId);
    setSelected(enrollments);
  };

  return (
    <div className="grid grid-cols-1 gap-4">
      <div className="border p-4 flex flex-col gap-3">
        <h3 className="font-semibold">
          {editingCourseId ? "Edit Course" : "Create Course"}
        </h3>

        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-3"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor="course-name">Course Name</Label>
            <Input
              id="course-name"
              value={form.name}
              onChange={(event) =>
                setForm((current) => ({ ...current, name: event.target.value }))
              }
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="course-code">Course Code</Label>
            <Input
              id="course-code"
              value={form.code}
              onChange={(event) =>
                setForm((current) => ({ ...current, code: event.target.value }))
              }
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="course-credits">SKS</Label>
            <Input
              id="course-credits"
              type="number"
              min={0}
              value={form.credits}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  credits: event.target.value,
                }))
              }
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="course-capacity">Capacity</Label>
            <Input
              id="course-capacity"
              type="number"
              min={1}
              value={form.capacity}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  capacity: event.target.value,
                }))
              }
            />
          </div>

          <div className="flex gap-2 md:col-span-2">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? "Saving..."
                : editingCourseId
                  ? "Update Course"
                  : "Create Course"}
            </Button>
            {editingCourseId ? (
              <Button type="button" variant="outline" onClick={resetForm}>
                Cancel Edit
              </Button>
            ) : null}
          </div>
        </form>
      </div>

      <div className="border p-4 flex flex-col gap-3">
        <h3 className="font-semibold">Your Courses</h3>

        {isLoading ? (
          <p className="text-sm text-muted-foreground">Loading courses...</p>
        ) : courses.length === 0 ? (
          <p className="text-sm text-muted-foreground">No courses available.</p>
        ) : (
          courses.map((course) => (
            <div
              key={course.id}
              className="border p-3 flex items-center justify-between gap-3"
            >
              <div className="flex flex-col">
                <span className="font-semibold">
                  {course.code} - {course.name}
                </span>
                <span className="text-sm text-muted-foreground">
                  {course.credits} SKS | Enrolled: {course.enrolledCount} /{" "}
                  {course.capacity}
                </span>
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleViewStudents(course.id)}
                >
                  View Students
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleEdit(course)}
                >
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => handleDelete(course.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="border p-4 flex flex-col gap-2">
        <h3 className="font-semibold">Enrolled Students</h3>

        {!selected ? (
          <p className="text-sm text-muted-foreground">
            Select a course to see enrolled students.
          </p>
        ) : selected.students.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No students enrolled for this course.
          </p>
        ) : (
          <div className="flex flex-col gap-2">
            {selected.students.map((student) => (
              <div key={student.studentId} className="border p-2 text-sm">
                <div>Student ID: {student.studentId}</div>
                <div className="text-muted-foreground">
                  Enrolled At: {new Date(student.enrolledAt).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
