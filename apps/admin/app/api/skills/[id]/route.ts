import { apiError, json } from "../../../../lib/api";
import { requireSession } from "../../../../lib/auth-server";
import { collections } from "../../../../lib/db";
import { id } from "../../../../lib/route-utils";
import { skillSchema } from "../../../../lib/schemas";
import { revalidatePublic } from "../../../../lib/revalidate";
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) { try { await requireSession(); const input = skillSchema.partial().parse(await request.json()); const result = await collections().skills.updateOne({ _id: id((await params).id) }, { $set: { ...input, updatedAt: new Date() } }); if (!result.matchedCount) throw new Error("NOT_FOUND"); return json({ ok: true, revalidated: await revalidatePublic() }); } catch (error) { return apiError(error); } }
export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) { try { await requireSession(); const result = await collections().skills.deleteOne({ _id: id((await params).id) }); if (!result.deletedCount) throw new Error("NOT_FOUND"); return json({ ok: true, revalidated: await revalidatePublic() }); } catch (error) { return apiError(error); } }
