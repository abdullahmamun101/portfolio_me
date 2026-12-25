import { getEnv } from "./env";
export async function revalidatePublic() {
  try {
    const env = getEnv();
    const response = await fetch(`${env.PUBLIC_SITE_URL}/api/revalidate`, { method: "POST", headers: { "Content-Type": "application/json", "x-revalidate-secret": env.REVALIDATE_SECRET }, cache: "no-store" });
    if (!response.ok) return false;
    return true;
  } catch { return false; }
}
