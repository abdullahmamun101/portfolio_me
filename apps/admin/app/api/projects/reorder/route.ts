import { apiError, json } from "../../../../lib/api";
import { requireSession } from "../../../../lib/auth-server";
import { collections } from "../../../../lib/db";
import { revalidatePublic } from "../../../../lib/revalidate";
import { z } from "zod";
import { ObjectId } from "mongodb";
const schema = z.object({ ids: z.array(z.string()).min(1) });
export async function POST(request: Request) {
  try { await requireSession(); const { ids } = schema.parse(await request.json()); const { projects } = collections(); await Promise.all(ids.map((value, order) => projects.updateOne({ _id: new ObjectId(value) }, { $set: { order, updatedAt: new Date() } }))); return json({ ok: true, revalidated: await revalidatePublic() }); } catch (error) { return apiError(error); }
}
