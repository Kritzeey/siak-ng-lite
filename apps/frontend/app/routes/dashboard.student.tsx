import { redirect } from "react-router";
import { useLoaderData, Form } from "react-router";

import { getSession } from "~/lib/api/auth";
import { ApiError } from "~/lib/api/client";
import { Button } from "~/components/ui/button";

export async function loader({ request }: { request: Request }) {
  try {
    const user = await getSession();
    if (user.role !== "STUDENT") {
      throw redirect("/dashboard/lecturer");
    }
    return { user };
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) {
      throw redirect("/login");
    }
    throw e;
  }
}

export default function StudentDashboard() {
  const { user } = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold">SIAK NG Student</h1>
          <Form method="post" action="/logout">
            <Button type="submit" variant="ghost" size="sm">
              Logout
            </Button>
          </Form>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">
        <div className="rounded-lg border bg-card p-6">
          <h2 className="text-lg font-semibold">Welcome, {user.name}</h2>
          <p className="mt-1 text-muted-foreground">{user.email}</p>
          <div className="mt-4 rounded-md bg-muted p-4">
            <p className="text-sm font-medium">Role: {user.role}</p>
            <p className="text-sm text-muted-foreground">ID: {user.id}</p>
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold">My Courses</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              View your enrolled courses
            </p>
          </div>
          <div className="rounded-lg border bg-card p-6">
            <h3 className="font-semibold">Schedule</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              View your class schedule
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
