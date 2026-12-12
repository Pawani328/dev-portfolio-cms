import { NextResponse } from "next/server";
import { sessionCookie } from "@/lib/auth";

export function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(sessionCookie);
  return response;
}
