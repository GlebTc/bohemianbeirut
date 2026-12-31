import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/menu" && request.nextUrl.searchParams.get("view") === "drinks") {
    const url = request.nextUrl.clone();
    url.search = "";
    url.hash = "hot-drinks";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/menu",
};
