import { ObjectId } from "mongodb";
import { requireSession } from "./auth-server";
import { apiError } from "./api";
import { revalidatePublic } from "./revalidate";
export async function withAdmin<T>(work: () => Promise<T>) { try { await requireSession(); return { data: await work(), revalidated: await revalidatePublic() }; } catch (error) { return { error: apiError(error) }; } }
export function id(value: string) { if (!ObjectId.isValid(value)) throw new Error("NOT_FOUND"); return new ObjectId(value); }
