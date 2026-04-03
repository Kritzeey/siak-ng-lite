import { redirect } from "react-router";
import { useLoaderData, Form } from "react-router";
import { getSession } from "~/lib/api/auth";
import { ApiError } from "~/lib/api/client";
import { Button } from "~/components/ui/button";
import { LecturerDashboard } from "~/components/dashboard/lecturer-dashboard";
import { StudentDashboard } from "~/components/dashboard/student-dashboard";
import { Role } from "~/lib/types/auth";

export async function loader() {
  try {
    const user = await getSession();

    return { user };
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) {
      throw redirect("/login");
    }

    throw e;
  }
}

export default function Dashboard() {
  const { user } = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen">
      <header className="border-b">
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-bold">SIAK NG {user.role}</h1>

          <Form method="post" action="/logout">
            <Button type="submit" variant="ghost">
              Logout
            </Button>
          </Form>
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
            <LecturerDashboard />
          ) : (
            <StudentDashboard />
          )}
        </div>
      </main>
    </div>
  );
}
