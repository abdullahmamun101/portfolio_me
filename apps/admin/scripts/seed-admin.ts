import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { getDb } from "../lib/db";
import { getEnv } from "../lib/env";

async function main() {
  const env = getEnv();
  const auth = betterAuth({ database: mongodbAdapter(getDb()), secret: env.BETTER_AUTH_SECRET, baseURL: env.BETTER_AUTH_URL, emailAndPassword: { enabled: true, disableSignUp: false }, user: { additionalFields: { role: { type: "string", required: true, defaultValue: "admin", input: false } } } });
  const existing = await getDb().collection("user").findOne({ email: env.ADMIN_EMAIL });
  if (!existing) await auth.api.signUpEmail({ body: { email: env.ADMIN_EMAIL, password: env.ADMIN_PASSWORD, name: "Abdullah Al Mamun" } });
  await getDb().collection("user").updateOne({ email: env.ADMIN_EMAIL }, { $set: { role: "admin", emailVerified: true, updatedAt: new Date() } });
  console.log(existing ? "Admin user updated." : "Admin user created.");
}
main().catch(error => { console.error(error instanceof Error ? error.message : "Admin seed failed."); process.exitCode = 1; });
