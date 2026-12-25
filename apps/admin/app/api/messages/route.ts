import { apiError, json } from "../../../lib/api";
import { requireSession } from "../../../lib/auth-server";
import { collections } from "../../../lib/db";
export async function GET(request: Request) { try { await requireSession(); const query = new URL(request.url).searchParams; const search = query.get("search")?.trim(); const filter: Record<string, unknown> = {}; if (search) filter.$or = [{ name: { $regex: search, $options: "i" } }, { email: { $regex: search, $options: "i" } }, { body: { $regex: search, $options: "i" } }]; const rows = await collections().messages.find(filter).sort({ createdAt: -1 }).toArray(); return json(rows.map((row) => ({ ...row, _id: row._id?.toString(), createdAt: row.createdAt.toISOString() }))); } catch (error) { return apiError(error); } }
