import { json } from "../../../../lib/api";
import { collections } from "../../../../lib/db";

export async function GET(request: Request) {
  try {
    const query = new URL(request.url).searchParams;
    const filter: Record<string, unknown> = { published: true };
    if (query.get("featured") === "true") filter.featured = true;
    const rows = await collections().projects.find(filter, { projection: { _id: 0, slug: 1, title: 1, summary: 1, category: 1, tech: 1, imageUrl: 1, liveUrl: 1, sourceUrl: 1 } }).sort({ order: 1 }).toArray();
    return json(rows.map((row) => ({ id: row.slug, name: row.title, summary: row.summary, stack: row.tech, category: row.category, href: "/projects", image: row.imageUrl || "/project-placeholder.svg", liveUrl: row.liveUrl || null, sourceUrl: row.sourceUrl || null })));
  } catch { return json({ error: "Public projects unavailable" }, { status: 503 }); }
}
