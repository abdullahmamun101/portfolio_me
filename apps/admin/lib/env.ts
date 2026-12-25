const required = ["MONGODB_URI", "MONGODB_DB", "BETTER_AUTH_SECRET", "BETTER_AUTH_URL", "ADMIN_EMAIL", "ADMIN_PASSWORD", "CLOUDINARY_CLOUD_NAME", "CLOUDINARY_API_KEY", "CLOUDINARY_API_SECRET", "PUBLIC_SITE_URL", "REVALIDATE_SECRET"] as const;
export type AdminEnv = Record<(typeof required)[number], string>;
export function getEnv(): AdminEnv {
  const values = {} as AdminEnv;
  for (const name of required) {
    const value = process.env[name];
    if (!value) throw new Error(`Missing required environment variable: ${name}`);
    values[name] = value;
  }
  return values;
}
