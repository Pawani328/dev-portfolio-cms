import { NextRequest, NextResponse } from "next/server";
import { adminPath } from "@/lib/admin-path";

export default function proxy(request: NextRequest) {
  if (adminPath === "/admin") return NextResponse.next();
  return NextResponse.rewrite(new URL("/not-found", request.url));
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
