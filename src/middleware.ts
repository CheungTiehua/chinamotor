import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const isZhHost = host.toLowerCase().startsWith("zh.");
  const { pathname } = request.nextUrl;

  if (!isZhHost) return NextResponse.next();
  if (pathname.startsWith("/zh")) return NextResponse.next();
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || PUBLIC_FILE.test(pathname)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/zh${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.rewrite(url);
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
