import { json } from "../../../../lib/api";
import { collections } from "../../../../lib/db";
export async function GET() {
  try {
    const row = await collections().profile.findOne({ key: "profile" }, { projection: { _id: 0, key: 0 } });
    if (!row) return json(null);
    return json({ name: row.name, role: row.role, location: row.location, bio: row.bio, email: row.email, socialLinks: row.socialLinks || [], portraitUrl: row.portraitUrl || null, cvUrl: row.cvUrl || null, education: row.education || [], processSteps: row.processSteps || [], openToWork: Boolean(row.openToWork) });
  } catch { return json({ error: "Public profile unavailable" }, { status: 503 }); }
}
