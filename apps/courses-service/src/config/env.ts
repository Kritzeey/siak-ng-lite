import { z } from "zod";

const schema = z.object({
  PORT: z.coerce.number().default(3002),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  DATABASE_URL: z.string(),
  JWT_SECRET: z.string().min(32),
  FRONTEND_URL: z.string().default("http://localhost:5173"),
  MAX_STUDENT_CREDITS: z.coerce.number().int().positive().default(24),
});

const parse = schema.safeParse(process.env);

if (!parse.success) {
  const messages = parse.error.issues.map((issue) => {
    const path = issue.path.join(".") || "unknown";

    if (issue.code === "invalid_type") {
      return `${path} is invalid`;
    }

    return `${path}: ${issue.message}`;
  });

  throw new Error(`Invalid environment variables: ${messages.join(", ")}`);
}

export const env = parse.data;
