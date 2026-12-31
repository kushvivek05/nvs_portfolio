import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { mapPrismaProject } from "@/lib/data";
import { prisma } from "@/lib/prisma";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const tagline = typeof body.tagline === "string" ? body.tagline.trim() : "";
    const summary = typeof body.summary === "string" ? body.summary.trim() : "";
    const primaryCategory =
      typeof body.primaryCategory === "string" ? body.primaryCategory.trim() : "SaaS & Web Apps";
    const client = typeof body.client === "string" ? body.client.trim() : "Client Partner";
    const year = typeof body.year === "string" ? body.year.trim() : "2026";
    const timeline = typeof body.timeline === "string" ? body.timeline.trim() : "10 Weeks";
    const liveUrl = typeof body.liveUrl === "string" && body.liveUrl.trim() ? body.liveUrl.trim() : null;
    const githubUrl =
      typeof body.githubUrl === "string" && body.githubUrl.trim() ? body.githubUrl.trim() : null;
    const techStackRaw = typeof body.techStack === "string" ? body.techStack : "";
    const techStack = techStackRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (!title || !tagline || !summary) {
      return NextResponse.json(
        { error: "Title, tagline, and summary are required." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(typeof body.slug === "string" && body.slug ? body.slug : title);
    const existing = await prisma.project.findUnique({ where: { slug: baseSlug } });
    const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const maxOrder = await prisma.project.aggregate({ _max: { displayOrder: true } });

    const created = await prisma.project.create({
      data: {
        slug,
        title: title.slice(0, 140),
        tagline: tagline.slice(0, 255),
        summary,
        primaryCategory: primaryCategory.slice(0, 64),
        categories: [primaryCategory] as unknown as Prisma.InputJsonValue,
        year: year.slice(0, 16),
        timeline: timeline.slice(0, 48),
        client: client.slice(0, 120),
        featured: Boolean(body.featured ?? true),
        published: Boolean(body.published ?? true),
        displayOrder: (maxOrder._max.displayOrder ?? 0) + 1,
        coverImage:
          typeof body.coverImage === "string" && body.coverImage.trim()
            ? body.coverImage.trim()
            : "/images/projects/pulsegrid.jpg",
        highlightPills: [
          "Production Launched",
          year || "2026",
        ] as unknown as Prisma.InputJsonValue,
        metrics: [
          { value: "99.9%", label: "Uptime SLA", note: "Production deployment" },
          { value: timeline, label: "Delivery Time", note: "Idea to launch" },
          { value: "100%", label: "Test Coverage", note: "Critical user flows" },
        ] as unknown as Prisma.InputJsonValue,
        techStack: (techStack.length > 0 ? techStack : ["Next.js", "TypeScript", "MySQL"]) as unknown as Prisma.InputJsonValue,
        deliverables: ["Web Platform", "API Architecture", "Production Infra"] as unknown as Prisma.InputJsonValue,
        challenge:
          typeof body.challenge === "string" && body.challenge.trim()
            ? body.challenge.trim()
            : `${client} needed a scalable, maintainable ${primaryCategory.toLowerCase()} system ready for rapid user growth.`,
        solution:
          typeof body.solution === "string" && body.solution.trim()
            ? body.solution.trim()
            : `NVS Studio architected and delivered ${title} with modern typed tooling, observable APIs, and responsive UI craft.`,
        architectureHighlights: [
          {
            index: "01",
            title: "Modular Service Core",
            description: "Clean boundaries isolate domain logic from transport and persistence layers.",
          },
          {
            index: "02",
            title: "Observable Deployments",
            description: "Structured telemetry and automated health checks keep production reliable.",
          },
        ] as unknown as Prisma.InputJsonValue,
        liveUrl,
        githubUrl,
      },
    });

    revalidatePath("/");
    revalidatePath("/work");
    return NextResponse.json({ project: mapPrismaProject(created) }, { status: 201 });
  } catch (error) {
    console.error("Failed to create project:", error);
    return NextResponse.json({ error: "Unable to create showcase project." }, { status: 500 });
  }
}
