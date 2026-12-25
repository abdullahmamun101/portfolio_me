import { json } from "../../../../lib/api";
import { collections } from "../../../../lib/db";
export async function GET() {
  try {
    const rows = await collections().skills.find({}, { projection: { _id: 0, name: 1, summary: 1, skills: 1, icon: 1, order: 1 } }).sort({ order: 1 }).toArray();
    return json(rows.map((row) => ({ id: row.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"), icon: row.icon || "", name: row.name, summary: row.summary, skills: row.skills })));
  } catch { return json({ error: "Public skills unavailable" }, { status: 503 }); }
}
