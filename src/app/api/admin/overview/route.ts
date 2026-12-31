import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { mapPrismaProject } from "@/lib/data";
import { prisma } from "@/lib/prisma";
import { isValidThemeTokens } from "@/config/themes";

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const [settings, themes, projects, inquiries] = await Promise.all([
      prisma.siteSetting.findUnique({ where: { id: 1 } }),
      prisma.themeConfig.findMany({ orderBy: [{ displayOrder: "asc" }, { id: "asc" }] }),
      prisma.project.findMany({ orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }] }),
      prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } }),
    ]);

    return NextResponse.json({
      settings,
      themes: themes
        .filter((t) => isValidThemeTokens(t.tokens))
        .map((t) => ({
          id: t.id,
          slug: t.slug,
          name: t.name,
          description: t.description,
          mode: t.mode,
          tokens: t.tokens,
          isDefault: t.isDefault,
          enabled: t.enabled,
          displayOrder: t.displayOrder,
        })),
      projects: projects.map(mapPrismaProject),
      inquiries: inquiries.map((inq) => ({
        id: inq.id,
        name: inq.name,
        email: inq.email,
        company: inq.company,
        projectTypes: Array.isArray(inq.projectTypes) ? inq.projectTypes : [],
        budgetRange: inq.budgetRange,
        brief: inq.brief,
        status: inq.status,
        createdAt: inq.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    console.error("Failed to fetch admin overview:", error);
    return NextResponse.json(
      { error: "Database error loading admin overview." },
      { status: 500 }
    );
  }
}
