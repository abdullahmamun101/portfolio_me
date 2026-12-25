import { z } from "zod";
import { apiError, json } from "../../../../lib/api";
import { requireSession } from "../../../../lib/auth-server";
import { signedUploadParams } from "../../../../lib/cloudinary";
const schema = z.object({ type: z.enum(["image/jpeg", "image/png", "image/webp", "image/avif"]), size: z.number().int().positive().max(5 * 1024 * 1024) });
export async function POST(request: Request) { try { await requireSession(); schema.parse(await request.json()); return json(signedUploadParams()); } catch (error) { return apiError(error); } }
