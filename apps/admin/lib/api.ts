import { NextResponse } from "next/server";
import { ZodError } from "zod";
export function json<T>(data: T, init?: ResponseInit) { return NextResponse.json(data, init); }
export function apiError(error: unknown) {
  if (error instanceof ZodError) return json({ error: "Validation failed", issues: error.issues.map(issue => ({ path: issue.path, message: issue.message })) }, { status: 400 });
  if (error instanceof Error && error.message === "UNAUTHORIZED") return json({ error: "Unauthorized" }, { status: 401 });
  if (error instanceof Error && error.message === "NOT_FOUND") return json({ error: "Not found" }, { status: 404 });
  return json({ error: "Internal server error" }, { status: 500 });
}
