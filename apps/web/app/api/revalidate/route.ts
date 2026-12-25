import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";

const tags = ["content-projects", "content-skills", "content-profile", "content-settings"];

export async function POST(request: Request) {
  const expected = process.env.REVALIDATE_SECRET;
  const received = request.headers.get("x-revalidate-secret");
  if (!expected || !received || received !== expected) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  revalidatePath("/", "layout");
  return NextResponse.json({ revalidated: true, tags });
}
