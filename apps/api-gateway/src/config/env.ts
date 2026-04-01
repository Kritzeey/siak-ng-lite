import { z } from "zod";

const schema = z.object({
  PORT: z.number().default(3000),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  JWT_SECRET: z.string(),
  AUTH_SERVICE_URL: z.string().url(),
  COURSES_SERVICE_URL: z.string().url(),
});

const parse = schema.safeParse(process.env);

if (!parse.success) {
  console.log("Invalid environment variables", z.treeifyError(parse.error));
  process.exit(1);
}

export const env = parse.data;
