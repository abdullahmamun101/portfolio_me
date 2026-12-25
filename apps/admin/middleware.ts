import { NextResponse, type NextRequest } from "next/server";
export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (pathname === "/login" || pathname.startsWith("/api/auth") || pathname.startsWith("/api/public/")) return NextResponse.next();
  const hasSessionCookie = Boolean(request.cookies.get("better-auth.session_token") || request.cookies.get("__Secure-better-auth.session_token"));
  if (pathname.startsWith("/api/")) return hasSessionCookie ? NextResponse.next() : NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasSessionCookie) return NextResponse.redirect(new URL("/login", request.url));
  return NextResponse.next();
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
