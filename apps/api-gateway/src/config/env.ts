import { z } from "zod";

const schema = z.object({
  PORT: z.coerce.number().default(3000),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  JWT_SECRET: z.string(),
  AUTH_SERVICE_URL: z.string().url(),
  COURSES_SERVICE_URL: z.string().url(),
  FRONTEND_URL: z.string().default("http://localhost:5173"),
});

const parse = schema.safeParse(process.env);

if (!parse.success) {
  const messages = parse.error.issues.map((issue) => {
    const path = issue.path.join(".") || "unknown";

    if (issue.code === "invalid_type") {
      return `${path} is required`;
    }

    return `${path}: ${issue.message}`;
  });

  throw new Error(`Invalid environment variables: ${messages.join(", ")}`);
}

export const env = parse.data;
