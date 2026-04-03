import { z } from "zod";

const schema = z.object({
  PORT: z.coerce.number().default(3001),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  DATABASE_URL: z.string(),
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().default("1d"),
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
