import { Form, Link, useActionData, useNavigation } from "react-router";
import { redirect } from "react-router";
import { z } from "zod";
import { toast } from "sonner";

import { signUp, getSession } from "~/lib/api/auth";
import { ApiError } from "~/lib/api/client";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import type { Role } from "~/lib/types/auth";

const signUpSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["LECTURER", "STUDENT"]),
});

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const result = signUpSchema.safeParse(data);
  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors };
  }

  try {
    await signUp({
      name: result.data.name,
      email: result.data.email,
      password: result.data.password,
      role: result.data.role as Role,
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

export default function SignUp() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>Sign Up</CardTitle>
        </CardHeader>
        <CardContent>
          <Form method="post" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
              />
              {actionData?.errors?.name && (
                <p className="text-sm text-destructive">
                  {actionData.errors.name[0]}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="email@example.com"
              />
              {actionData?.errors?.email && (
                <p className="text-sm text-destructive">
                  {actionData.errors.email[0]}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" />
              {actionData?.errors?.password && (
                <p className="text-sm text-destructive">
                  {actionData.errors.password[0]}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Role</Label>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <Input
                    id="role-lecturer"
                    name="role"
                    type="radio"
                    value="LECTURER"
                    className="w-4 h-4"
                  />
                  <Label htmlFor="role-lecturer" className="font-normal">
                    Lecturer
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    id="role-student"
                    name="role"
                    type="radio"
                    value="STUDENT"
                    className="w-4 h-4"
                  />
                  <Label htmlFor="role-student" className="font-normal">
                    Student
                  </Label>
                </div>
              </div>
              {actionData?.errors?.role && (
                <p className="text-sm text-destructive">
                  {actionData.errors.role[0]}
                </p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Signing up..." : "Sign Up"}
            </Button>
          </Form>
          <p className="mt-4 text-sm text-center text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="underline underline-offset-4">
              Log in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
