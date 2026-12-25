import { apiError, json } from "../../../lib/api";
import { requireSession } from "../../../lib/auth-server";
import { collections } from "../../../lib/db";
import { skillSchema } from "../../../lib/schemas";
import { revalidatePublic } from "../../../lib/revalidate";
export async function GET() { try { await requireSession(); const rows = await collections().skills.find({}).sort({ order: 1 }).toArray(); return json(rows.map((row) => ({ ...row, _id: row._id?.toString(), updatedAt: row.updatedAt.toISOString() }))); } catch (error) { return apiError(error); } }
export async function POST(request: Request) { try { await requireSession(); const input = skillSchema.parse(await request.json()); const { skills } = collections(); const last = await skills.findOne({}, { sort: { order: -1 } }); const row = { ...input, order: (last?.order ?? -1) + 1, updatedAt: new Date() }; const result = await skills.insertOne(row); return json({ skill: { ...row, _id: result.insertedId.toString() }, revalidated: await revalidatePublic() }, { status: 201 }); } catch (error) { return apiError(error); } }
