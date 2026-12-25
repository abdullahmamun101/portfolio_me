import { NextResponse } from "next/server";

function invalid(message: string, status = 400) { return NextResponse.json({ error: message }, { status }); }

export async function POST(request: Request) {
  const base = process.env.ADMIN_API_URL?.replace(/\/$/, "");
  if (!base) return invalid("Contact service is not configured.", 503);
  try {
    const body = await request.json() as { name?: unknown; email?: unknown; message?: unknown; honeypot?: unknown };
    if (typeof body.name !== "string" || body.name.trim().length < 2) return invalid("Please enter your name.");
    if (typeof body.email !== "string" || !/^\S+@\S+\.\S+$/.test(body.email.trim())) return invalid("Please enter a valid email address.");
    if (typeof body.message !== "string" || body.message.trim().length < 10) return invalid("Please enter a longer message.");
    const response = await fetch(`${base}/api/public/messages`, { method: "POST", headers: { "Content-Type": "application/json", ...(process.env.NEXT_PUBLIC_SITE_URL ? { Origin: process.env.NEXT_PUBLIC_SITE_URL } : {}) }, body: JSON.stringify({ name: body.name, email: body.email, message: body.message, honeypot: typeof body.honeypot === "string" ? body.honeypot : "" }), cache: "no-store" });
    const payload = await response.json().catch(() => ({ error: "Contact service unavailable." }));
    return NextResponse.json(payload, { status: response.status });
  } catch (error) {
    console.error("[contact] Failed to forward message to admin API", error);
    return invalid("We could not send your message. Please try again.", 503);
  }
}
