import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getSession } from "~/lib/api/auth";
import { ApiError } from "~/lib/api/client";
import { Button } from "~/components/ui/button";
import { LecturerDashboard } from "~/components/dashboard/lecturer-dashboard";
import { StudentDashboard } from "~/components/dashboard/student-dashboard";
import { logOut } from "~/lib/api/auth";
import { Role, type User } from "~/lib/types/auth";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      try {
        const sessionUser = await getSession();
        setUser(sessionUser);
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          navigate("/login", { replace: true });
          return;
        }

        throw error;
      } finally {
        setIsLoading(false);
      }
    })();
  }, [navigate]);

  const handleLogout = async (): Promise<void> => {
    await logOut();
    navigate("/login", { replace: true });
  };

  if (isLoading || !user) {
    return <main className="p-4">Loading dashboard...</main>;
  }

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold">SIAK NG {user.role}</h1>

          <div>
            <Button type="button" variant="ghost" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="p-4">
        <div className="border">
          <div className="flex flex-col gap-2 p-4">
            <span className="text-4xl font-bold">Welcome, {user.name}</span>
            <span>Role: {user.role}</span>
            <span>{user.email}</span>

            <span>ID: {user.id}</span>
          </div>
        </div>

        <div className="mt-4">
          {user.role === Role.LECTURER ? (
            <LecturerDashboard lecturerId={user.id} />
          ) : (
            <StudentDashboard />
          )}
        </div>
      </main>
    </div>
  );
}
