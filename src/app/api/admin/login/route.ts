import { NextRequest, NextResponse } from "next/server";
import { createAdminSession, sessionCookie, sessionMaxAge, verifyAdmin } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!verifyAdmin(body?.password)) {
    return NextResponse.json({ error: "Invalid password." }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(sessionCookie, createAdminSession(), {
    httpOnly: true,
    secure: request.nextUrl.protocol === "https:" || process.env.VERCEL === "1",
    sameSite: "strict",
    path: "/",
    maxAge: sessionMaxAge,
  });
  return response;
}
