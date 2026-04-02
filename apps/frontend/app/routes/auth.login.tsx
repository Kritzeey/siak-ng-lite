import { Form, Link, useActionData, useNavigation } from "react-router";
import { redirect } from "react-router";
import { z } from "zod";
import { toast } from "sonner";
import { logIn, getSession } from "~/lib/api/auth";
import { ApiError } from "~/lib/api/client";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";

const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();

  const data = Object.fromEntries(formData);

  const result = loginSchema.safeParse(data);

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  try {
    await logIn({
      email: result.data.email,
      password: result.data.password,
    });

    const user = await getSession();

    if (user.role === "LECTURER") {
      throw redirect("/dashboard/lecturer");
    }

    throw redirect("/dashboard/student");
  } catch (e) {
    if (e instanceof ApiError) {
      if (e.status >= 500) {
        toast.error(e.message);

        return null;
      }

      return { errors: { email: [e.message] } };
    }

    if (e instanceof Response) {
      throw e;
    }

    throw e;
  }
}

export default function Login() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-xl">
        <CardHeader>
          <CardTitle>Log In</CardTitle>
        </CardHeader>
        <CardContent>
          <Form method="post" className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>

              <Input
                id="email"
                name="email"
                type="email"
                placeholder="email@example.com"
              />

              {actionData?.errors?.email && (
                <p className="text-destructive">{actionData.errors.email[0]}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>

              <Input
                id="password"
                name="password"
                type="password"
                placeholder="●●●●●●●●"
              />

              {actionData?.errors?.password && (
                <p className="text-destructive">
                  {actionData.errors.password[0]}
                </p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Logging in..." : "Log In"}
            </Button>
          </Form>
          <p className="mt-4 text-sm text-center text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link to="/signup" className="underline underline-offset-4">
              Sign up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
