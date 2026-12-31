import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const activeThemeSlug =
      typeof body.activeThemeSlug === "string" ? body.activeThemeSlug.trim() : undefined;
    const allowThemeSwitch =
      typeof body.allowThemeSwitch === "boolean" ? body.allowThemeSwitch : undefined;
    const companyName =
      typeof body.companyName === "string" ? body.companyName.trim() : undefined;
    const availability =
      typeof body.availability === "string" ? body.availability.trim() : undefined;
    const email = typeof body.email === "string" ? body.email.trim() : undefined;

    if (activeThemeSlug) {
      const exists = await prisma.themeConfig.findUnique({ where: { slug: activeThemeSlug } });
      if (!exists) {
        return NextResponse.json({ error: "Selected theme preset not found." }, { status: 400 });
      }
      await prisma.$transaction([
        prisma.themeConfig.updateMany({ data: { isDefault: false } }),
        prisma.themeConfig.update({
          where: { slug: activeThemeSlug },
          data: { isDefault: true },
        }),
      ]);
    }

    const updated = await prisma.siteSetting.update({
      where: { id: 1 },
      data: {
        ...(activeThemeSlug ? { activeThemeSlug } : {}),
        ...(allowThemeSwitch !== undefined ? { allowThemeSwitch } : {}),
        ...(companyName ? { companyName: companyName.slice(0, 80) } : {}),
        ...(availability ? { availability: availability.slice(0, 120) } : {}),
        ...(email ? { email: email.slice(0, 160) } : {}),
      },
    });

    revalidatePath("/", "layout");
    return NextResponse.json({ settings: updated });
  } catch (error) {
    console.error("Failed to update settings:", error);
    return NextResponse.json({ error: "Failed to save studio settings." }, { status: 500 });
  }
}
