import NotFoundException from "@/src/exceptions/NotFoundException";
import { logError } from "@/src/lib/logger";
import { ProfileService } from "@/src/services/ProfileService";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    const profile = await ProfileService.getPublicProfile();
    return NextResponse.json(profile, { status: 200 });
  } catch (error: any) {
    if (error instanceof NotFoundException) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    logError("GET /api/public/profile failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}