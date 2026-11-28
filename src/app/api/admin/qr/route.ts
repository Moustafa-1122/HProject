import { NextRequest, NextResponse } from "next/server";
import { QrService } from "../../../../services/QrService";
import { requireAdmin } from "../../../../lib/auth";
import { logError } from "../../../../lib/logger";

export async function GET(request: NextRequest) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
    const configuredHostname = configuredSiteUrl ? new URL(configuredSiteUrl).hostname : "";
    const isLocalhost = ["localhost", "127.0.0.1", "[::1]"].includes(configuredHostname);
    const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0].trim();
    const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0].trim();
    const requestOrigin = forwardedHost
      ? `${forwardedProto === "http" ? "http" : "https"}://${forwardedHost}`
      : request.nextUrl.origin;
    const siteUrl = configuredSiteUrl && !isLocalhost ? configuredSiteUrl : requestOrigin;
    const png = await QrService.generatePng(siteUrl);

    return new NextResponse(new Uint8Array(png), {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": 'inline; filename="qr-code.png"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error: any) {
    logError("GET /api/admin/qr failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}