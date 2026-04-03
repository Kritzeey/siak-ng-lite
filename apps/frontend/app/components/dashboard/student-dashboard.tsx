import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  dropCourse,
  enrollCourse,
  getMyEnrollments,
  listCourses,
} from "~/lib/api/courses";
import { ApiError } from "~/lib/api/client";
import type { CourseCatalogItem, MyEnrollments } from "~/lib/types/courses";
import { Button } from "../ui/button";

export function StudentDashboard() {
  const [courses, setCourses] = useState<CourseCatalogItem[]>([]);
  const [summary, setSummary] = useState<MyEnrollments | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [pendingCourseId, setPendingCourseId] = useState<string | null>(null);

  const refreshData = useCallback(async (): Promise<void> => {
    const [catalog, myEnrollments] = await Promise.all([
      listCourses(),
      getMyEnrollments(),
    ]);

    setCourses(catalog);
    setSummary(myEnrollments);
  }, []);

  useEffect(() => {
    void (async () => {
      try {
        await refreshData();
      } finally {
        setIsLoading(false);
      }
    })();
  }, [refreshData]);

  const totalCredits = summary?.totalCredits ?? 0;
  const maxCredits = summary?.maxCredits ?? 24;

  const enrolledCourseIds = useMemo(() => {
    return new Set(summary?.courses.map((course) => course.id) ?? []);
  }, [summary]);

  const handleEnrollToggle = async (
    courseId: string,
    isEnrolled: boolean,
  ): Promise<void> => {
    setPendingCourseId(courseId);

    try {
      if (isEnrolled) {
        await dropCourse(courseId);
      } else {
        await enrollCourse(courseId);
      }

      await refreshData();
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.code === "CourseCapacityExceededException") {
          toast.error("Failed to enroll: class quota is full.");
        } else if (error.code === "CreditLimitExceededException") {
          toast.error("Failed to enroll: credit limit exceeded.");
        } else {
          toast.error(error.message);
        }

        return;
      }

      throw error;
    } finally {
      setPendingCourseId(null);
    }
  };

  if (isLoading) {
    return <div className="border p-4">Loading study plan...</div>;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="border p-4 flex flex-col gap-2">
        <h3 className="font-semibold">Study Plan Status</h3>
        <span className="text-sm">
          Current Credits: <strong>{totalCredits}</strong> / {maxCredits} SKS
        </span>
      </div>

      <div className="border p-4 flex flex-col gap-3">
        <h3 className="font-semibold">Available Courses</h3>

        {courses.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No courses have been published yet.
          </p>
        ) : (
          courses.map((course) => {
            const isEnrolled = enrolledCourseIds.has(course.id);
            const isPending = pendingCourseId === course.id;
            const isFull = course.remainingQuota <= 0;
            const isCreditLimited = totalCredits + course.credits > maxCredits;
            const isDisabled =
              isPending || (!isEnrolled && (isFull || isCreditLimited));

            return (
              <div
                key={course.id}
                className="border p-3 flex items-center justify-between"
              >
                <div className="flex flex-col">
                  <span className="font-semibold">
                    {course.code} - {course.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {course.credits} SKS | Remaining quota:{" "}
                    {course.remainingQuota}
                  </span>
                </div>

                <Button
                  type="button"
                  variant={isEnrolled ? "outline" : "default"}
                  disabled={isDisabled}
                  onClick={() => handleEnrollToggle(course.id, isEnrolled)}
                >
                  {isPending ? "Updating..." : isEnrolled ? "Drop" : "Take"}
                </Button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
