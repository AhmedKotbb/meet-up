import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535),
  CLIENT_URL: z.url({ protocol: /^https?$/ }),
  MONGODB_URI: z.string().regex(/^mongodb(\+srv)?:\/\//),
  STUN_URLS: z.string().regex(/^stuns?:/),
  TURN_URLS: z.string().regex(/^turns?:/),
  TURN_USERNAME: z.string().min(1),
  TURN_CREDENTIAL: z.string().min(1),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  for (const issue of parsed.error.issues) {
    const key = issue.path[0] ?? "env";
    console.error(`${String(key)}: ${issue.message}`);
  }
  process.exit(1);
}

export const config = parsed.data;
