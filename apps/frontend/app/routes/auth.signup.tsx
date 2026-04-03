import { Link, useNavigate } from "react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { signUp } from "~/lib/api/auth";
import { ApiError } from "~/lib/api/client";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Button } from "~/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import type { Role } from "~/lib/types/auth";

const signUpSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["LECTURER", "STUDENT"]),
});

type FormErrors = {
  name?: string[];
  email?: string[];
  password?: string[];
  role?: string[];
};

export default function SignUp() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "" as "" | Role,
  });

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    const result = signUpSchema.safeParse(formData);

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      await signUp({
        name: result.data.name,
        email: result.data.email,
        password: result.data.password,
        role: result.data.role as Role,
      });
      navigate("/login");
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status >= 500) {
          toast.error(error.message);
        } else {
          setErrors({ email: [error.message] });
        }

        return;
      }

      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Card className="w-2xl">
        <CardHeader>
          <CardTitle>Sign Up</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="name">Name</Label>

              <Input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formData.name}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    name: event.target.value,
                  }))
                }
              />

              {errors.name && (
                <p className="text-destructive">{errors.name[0]}</p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>

              <Input
                id="email"
                name="email"
                type="email"
                placeholder="email@example.com"
                value={formData.email}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    email: event.target.value,
                  }))
                }
              />

              {errors.email && (
                <p className="text-destructive">{errors.email[0]}</p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>

              <Input
                placeholder="●●●●●●●●"
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={(event) =>
                  setFormData((current) => ({
                    ...current,
                    password: event.target.value,
                  }))
                }
              />

              {errors.password && (
                <p className="text-destructive">{errors.password[0]}</p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label>Role</Label>

              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <Input
                    id="role-lecturer"
                    name="role"
                    type="radio"
                    value="LECTURER"
                    className="w-4 h-4"
                    checked={formData.role === "LECTURER"}
                    onChange={(event) =>
                      setFormData((current) => ({
                        ...current,
                        role: event.target.value as Role,
                      }))
                    }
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
                    checked={formData.role === "STUDENT"}
                    onChange={(event) =>
                      setFormData((current) => ({
                        ...current,
                        role: event.target.value as Role,
                      }))
                    }
                  />

                  <Label htmlFor="role-student" className="font-normal">
                    Student
                  </Label>
                </div>
              </div>

              {errors.role && (
                <p className="text-destructive">{errors.role[0]}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Signing up..." : "Sign Up"}
            </Button>
          </form>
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
