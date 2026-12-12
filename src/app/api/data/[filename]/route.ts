import { NextRequest, NextResponse } from "next/server";
import { hasAdminSession } from "@/lib/auth";
import { isValidContent } from "@/lib/content-validation";
import { isContentFile, isReadOnlyContent, readJson, writeJson } from "@/lib/json-db";

type Context = { params: Promise<{ filename: string }> };

function error(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

export async function GET(_request: NextRequest, { params }: Context) {
  if (!(await hasAdminSession())) return error("Sign in to access the content editor.", 401);
  const { filename } = await params;
  if (!isContentFile(filename)) return error("Content file not found.", 404);

  try {
    return NextResponse.json(readJson(filename), { headers: { "Cache-Control": "no-store" } });
  } catch {
    return error("The content file could not be read.", 500);
  }
}

export async function PUT(request: NextRequest, { params }: Context) {
  if (!(await hasAdminSession())) return error("Sign in to save content.", 401);
  const { filename } = await params;
  if (!isContentFile(filename)) return error("Content file not found.", 404);
  if (isReadOnlyContent()) return error("Content is read-only on Vercel. Edit the local JSON files and redeploy.", 403);

  const data: unknown = await request.json().catch(() => undefined);
  if (!isValidContent(filename, data)) return error("The content does not match this file’s schema. Check required fields, dates, URLs, and slugs.", 400);

  try {
    writeJson(filename, data);
    return NextResponse.json({ success: true });
  } catch {
    return error("The content could not be saved. Check that the data directory is writable.", 500);
  }
}
