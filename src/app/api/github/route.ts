import { NextResponse } from "next/server";
import { fetchGitHubProjects } from "@/lib/github";

export async function GET() {
  const username = process.env.GITHUB_USERNAME || "Pawani328";
  try {
    return NextResponse.json(await fetchGitHubProjects(username));
  } catch {
    return NextResponse.json({ error: "GitHub is unavailable.", projects: [] }, { status: 503 });
  }
}
