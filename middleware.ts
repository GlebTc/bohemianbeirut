import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/menu" && request.nextUrl.searchParams.get("view") === "drinks") {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? request.nextUrl.host;
    const proto = request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "") ?? "https";
    return NextResponse.redirect(`${proto}://${host}/menu#hot-drinks`, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/menu",
};
