import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { getDb } from "./db";
import { getEnv } from "./env";

let instance: ReturnType<typeof betterAuth> | undefined;
export function getAuth() {
  if (!instance) {
    const env = getEnv();
    instance = betterAuth({ database: mongodbAdapter(getDb()), secret: env.BETTER_AUTH_SECRET, baseURL: env.BETTER_AUTH_URL, trustedOrigins: [env.BETTER_AUTH_URL], emailAndPassword: { enabled: true, disableSignUp: true }, user: { additionalFields: { role: { type: "string", required: true, defaultValue: "admin", input: false } } }, rateLimit: { enabled: true, window: 60, max: 5 } }) as unknown as ReturnType<typeof betterAuth>;
  }
  return instance!;
}
