import { apiError, json } from "../../../lib/api";
import { requireSession } from "../../../lib/auth-server";
import { collections } from "../../../lib/db";
import { projectSchema } from "../../../lib/schemas";
import { revalidatePublic } from "../../../lib/revalidate";

export async function GET(request: Request) {
  try {
    await requireSession();
    const query = new URL(request.url).searchParams;
    const search = query.get("search")?.trim();
    const status = query.get("status");
    const filter: Record<string, unknown> = {};
    if (search) filter.$or = [{ title: { $regex: search, $options: "i" } }, { summary: { $regex: search, $options: "i" } }, { tech: { $regex: search, $options: "i" } }];
    if (status === "published") filter.published = true;
    if (status === "draft") filter.published = false;
    const projects = await collections().projects.find(filter).sort({ order: 1, createdAt: -1 }).toArray();
    return json(projects.map((project) => ({ ...project, _id: project._id?.toString(), createdAt: project.createdAt.toISOString(), updatedAt: project.updatedAt.toISOString() })));
  } catch (error) { return apiError(error); }
}

export async function POST(request: Request) {
  try {
    await requireSession();
    const input = projectSchema.parse(await request.json());
    const { projects } = collections();
    if (await projects.findOne({ slug: input.slug })) throw new Error("DUPLICATE");
    const last = await projects.findOne({}, { sort: { order: -1 } });
    const now = new Date();
    const result = await projects.insertOne({ ...input, order: (last?.order ?? -1) + 1, createdAt: now, updatedAt: now });
    return json({ project: { ...input, _id: result.insertedId.toString(), order: (last?.order ?? -1) + 1 }, revalidated: await revalidatePublic() }, { status: 201 });
  } catch (error) { return apiError(error instanceof Error && error.message === "DUPLICATE" ? new Error("Validation failed") : error); }
}
