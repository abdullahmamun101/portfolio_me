import { json } from "../../../../lib/api";
import { collections } from "../../../../lib/db";
export async function GET() {
  try {
    const row = await collections().settings.findOne({ key: "settings" }, { projection: { _id: 0, key: 0, maintenance: 0 } });
    if (!row) return json(null);
    return json({ siteTitle: row.siteTitle, description: row.description || "", contactEmail: row.contactEmail, openToWork: Boolean(row.openToWork), socialLinks: row.socialLinks || [], navigationLabels: row.navigationLabels || {} });
  } catch { return json({ error: "Public settings unavailable" }, { status: 503 }); }
}
