import { apiError, json } from "../../../../lib/api";
import { requireSession } from "../../../../lib/auth-server";
import { collections } from "../../../../lib/db";
import { id } from "../../../../lib/route-utils";
import { revalidatePublic } from "../../../../lib/revalidate";
import { z } from "zod";
const schema = z.object({ read: z.boolean() });
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) { try { await requireSession(); const input = schema.parse(await request.json()); const result = await collections().messages.updateOne({ _id: id((await params).id) }, { $set: input }); if (!result.matchedCount) throw new Error("NOT_FOUND"); return json({ ok: true, revalidated: await revalidatePublic() }); } catch (error) { return apiError(error); } }
export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) { try { await requireSession(); const result = await collections().messages.deleteOne({ _id: id((await params).id) }); if (!result.deletedCount) throw new Error("NOT_FOUND"); return json({ ok: true, revalidated: await revalidatePublic() }); } catch (error) { return apiError(error); } }
