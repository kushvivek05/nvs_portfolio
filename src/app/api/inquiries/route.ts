import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 8;

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "local";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = ipBuckets.get(ip);
  if (!existing || now > existing.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  existing.count += 1;
  return existing.count > MAX_REQUESTS_PER_WINDOW;
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many submissions received. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;

    // Silent honeypot protection for automated spam bots.
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        {
          id: 0,
          reference: "NVS-OK",
          status: "NEW",
          createdAt: new Date().toISOString(),
        },
        { status: 201 }
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const budgetRange = typeof body.budgetRange === "string" ? body.budgetRange.trim() : "";
    const brief = typeof body.brief === "string" ? body.brief.trim() : "";
    const projectTypes = Array.isArray(body.projectTypes)
      ? body.projectTypes
          .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
          .slice(0, 10)
      : [];

    const errors: Record<string, string> = {};
    if (!name || name.length < 2) {
      errors.name = "Please enter your name.";
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      errors.email = "Please provide a valid work email address.";
    }
    if (!budgetRange) {
      errors.budgetRange = "Please select an estimated budget range.";
    }
    if (!brief || brief.length < 15) {
      errors.brief = "Please share at least 15 characters about your project.";
    } else if (brief.length > 4000) {
      errors.brief = "Project brief must be under 4,000 characters.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: "Validation failed", fieldErrors: errors }, { status: 400 });
    }

    const created = await prisma.inquiry.create({
      data: {
        name: name.slice(0, 120),
        email: email.slice(0, 160),
        company: company ? company.slice(0, 140) : null,
        projectTypes: projectTypes as unknown as Prisma.InputJsonValue,
        budgetRange: budgetRange.slice(0, 64),
        brief,
        status: "NEW",
      },
      select: {
        id: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        id: created.id,
        reference: `NVS-${String(created.id).padStart(4, "0")}`,
        status: created.status,
        createdAt: created.createdAt.toISOString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create inquiry:", error);
    return NextResponse.json(
      { error: "Unable to save your inquiry right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
