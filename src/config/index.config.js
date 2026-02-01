import "dotenv/config";
import { z } from "zod";

const configSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "local"]).default("local"),
  PORT: z.coerce.number().int().positive(),
  DATABASE_URL: z.url(),
});

export function loadConfig() {
  const parsed = configSchema.safeParse(process.env);

  if (!parsed.success) {
    throw new Error(`Invalid environment variables:\n${parsed.error}`);
  }

  const env = parsed.data;

  return {
    env: env.NODE_ENV,
    port: env.PORT,
    databaseUrl: env.DATABASE_URL,
  };
}
