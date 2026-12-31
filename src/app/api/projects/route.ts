import { NextRequest, NextResponse } from "next/server";
import { getPublishedProjects } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? undefined;
  const query = searchParams.get("q") ?? undefined;
  const featuredOnly = searchParams.get("featured") === "true";

  const projects = await getPublishedProjects({ category, query, featuredOnly });
  return NextResponse.json({ projects, count: projects.length });
}
