import { NextResponse } from "next/server";
import { InquiryStatus } from "@prisma/client";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

const ALLOWED_STATUSES: InquiryStatus[] = ["NEW", "REVIEWED", "ARCHIVED"];

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const inquiryId = Number(id);
  if (!Number.isInteger(inquiryId) || inquiryId <= 0) {
    return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const status = typeof body.status === "string" ? body.status.toUpperCase() : "";
    if (!ALLOWED_STATUSES.includes(status as InquiryStatus)) {
      return NextResponse.json({ error: "Invalid inquiry status." }, { status: 400 });
    }

    const updated = await prisma.inquiry.update({
      where: { id: inquiryId },
      data: { status: status as InquiryStatus },
      select: { id: true, status: true, updatedAt: true },
    });

    return NextResponse.json({ inquiry: updated });
  } catch (error) {
    console.error("Failed to update inquiry:", error);
    return NextResponse.json({ error: "Unable to update inquiry status." }, { status: 500 });
  }
}
