import { NextResponse } from "next/server";
import { getSiteBundle } from "@/lib/data";

export async function GET() {
  const { settings, themes, dbConnected } = await getSiteBundle();
  return NextResponse.json({
    activeThemeSlug: settings.activeThemeSlug,
    allowThemeSwitch: settings.allowThemeSwitch,
    themes,
    dbConnected,
  });
}
