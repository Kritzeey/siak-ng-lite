import { z } from "zod";

const schema = z.object({
  PORT: z.number().default(3002),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  DATABASE_URL: z.string(),
  JWT_SECRET: z.string().min(32),
});

const parse = schema.safeParse(process.env);

if (!parse.success) {
  throw new Error(
    `Invalid environment variables: ${z.treeifyError(parse.error)}`,
  );
}

export const env = parse.data;
