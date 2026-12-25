import { ensureIndexes } from "../../../lib/db";
import { apiError, json } from "../../../lib/api";
import { requireSession } from "../../../lib/auth-server";
export async function GET() { try { await requireSession(); await ensureIndexes(); return json({ ok: true }); } catch (error) { return apiError(error); } }
