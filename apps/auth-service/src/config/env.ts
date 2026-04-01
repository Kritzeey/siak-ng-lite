import { z } from "zod";

const schema = z.object({
  PORT: z.number().default(3001),
  NODE_ENV: z.enum(["development", "production"]).default("development"),
  DATABASE_URL: z.string(),
  JWT_SECRET: z.string(),
  JWT_EXPIRES_IN: z.string().default("1d"),
});

const parse = schema.safeParse(process.env);

if (!parse.success) {
  console.log("Invalid environment variables", z.treeifyError(parse.error));
  process.exit(1);
}

export const env = parse.data;
