import { getEnv } from "./env";
import { createHash } from "node:crypto";
export function signedUploadParams() {
  const env = getEnv();
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = createHash("sha1").update(`folder=portfolio&timestamp=${timestamp}${env.CLOUDINARY_API_SECRET}`).digest("hex");
  return { timestamp, signature, apiKey: env.CLOUDINARY_API_KEY, cloudName: env.CLOUDINARY_CLOUD_NAME, folder: "portfolio" };
}
