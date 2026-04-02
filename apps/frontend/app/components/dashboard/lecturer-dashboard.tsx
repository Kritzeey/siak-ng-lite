import type { User } from "~/lib/types/auth";

export function LecturerDashboard({ user }: { user: User }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="border p-4 flex flex-col gap-2">
        <h3 className="font-semibold">Courses</h3>

        <p className="text-sm text-muted-foreground">
          Manage your courses and assignments
        </p>
      </div>
      <div className="border p-4 flex flex-col gap-2">
        <h3 className="font-semibold">Students</h3>

        <p className="text-sm text-muted-foreground">
          View and manage enrolled students
        </p>
      </div>
    </div>
  );
}
