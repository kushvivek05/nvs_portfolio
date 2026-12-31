import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { mapPrismaProject } from "@/lib/data";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const projectId = Number(id);
  if (!Number.isInteger(projectId) || projectId <= 0) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const updated = await prisma.project.update({
      where: { id: projectId },
      data: {
        ...(typeof body.published === "boolean" ? { published: body.published } : {}),
        ...(typeof body.featured === "boolean" ? { featured: body.featured } : {}),
        ...(body.liveUrl !== undefined
          ? { liveUrl: typeof body.liveUrl === "string" && body.liveUrl.trim() ? body.liveUrl.trim() : null }
          : {}),
        ...(body.githubUrl !== undefined
          ? {
              githubUrl:
                typeof body.githubUrl === "string" && body.githubUrl.trim()
                  ? body.githubUrl.trim()
                  : null,
            }
          : {}),
      },
    });

    revalidatePath("/");
    revalidatePath("/work");
    revalidatePath(`/work/${updated.slug}`);
    return NextResponse.json({ project: mapPrismaProject(updated) });
  } catch (error) {
    console.error("Failed to update project:", error);
    return NextResponse.json({ error: "Unable to update project." }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const projectId = Number(id);
  if (!Number.isInteger(projectId) || projectId <= 0) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  try {
    const deleted = await prisma.project.delete({ where: { id: projectId } });
    revalidatePath("/");
    revalidatePath("/work");
    return NextResponse.json({ ok: true, slug: deleted.slug });
  } catch (error) {
    console.error("Failed to delete project:", error);
    return NextResponse.json({ error: "Unable to delete project." }, { status: 500 });
  }
}
