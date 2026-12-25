import { apiError, json } from "../../../lib/api";
import { requireSession } from "../../../lib/auth-server";
import { collections } from "../../../lib/db";
import { profileSchema } from "../../../lib/schemas";
import { revalidatePublic } from "../../../lib/revalidate";
export async function GET() { try { await requireSession(); const row = await collections().profile.findOne({ key: "profile" }); return json(row ? { ...row, _id: row._id?.toString(), updatedAt: row.updatedAt.toISOString() } : null); } catch (error) { return apiError(error); } }
export async function PATCH(request: Request) { try { await requireSession(); const input = profileSchema.parse(await request.json()); const row = { key: "profile" as const, ...input, updatedAt: new Date() }; await collections().profile.updateOne({ key: "profile" }, { $set: row }, { upsert: true }); return json({ ok: true, revalidated: await revalidatePublic() }); } catch (error) { return apiError(error); } }
