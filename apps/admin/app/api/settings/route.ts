import { apiError, json } from "../../../lib/api";
import { requireSession } from "../../../lib/auth-server";
import { collections } from "../../../lib/db";
import { settingsSchema } from "../../../lib/schemas";
import { revalidatePublic } from "../../../lib/revalidate";
export async function GET() { try { await requireSession(); const row = await collections().settings.findOne({ key: "settings" }); return json(row ? { ...row, _id: row._id?.toString(), updatedAt: row.updatedAt.toISOString() } : null); } catch (error) { return apiError(error); } }
export async function PATCH(request: Request) { try { await requireSession(); const input = settingsSchema.parse(await request.json()); const row = { key: "settings" as const, ...input, updatedAt: new Date() }; await collections().settings.updateOne({ key: "settings" }, { $set: row }, { upsert: true }); return json({ ok: true, revalidated: await revalidatePublic() }); } catch (error) { return apiError(error); } }
