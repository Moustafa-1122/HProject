import { NextRequest, NextResponse } from "next/server";
import { ProfileService } from "../../../../services/ProfileService";
import { profileUpdateSchema } from "../../../../types/profile";
import { validate } from "../../../../lib/validate";
import { requireAdmin } from "../../../../lib/auth";
import { logError } from "../../../../lib/logger";
import NotFoundException from "../../../../exceptions/NotFoundException";

export async function PATCH(request: NextRequest) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const { data, errorResponse } = validate(profileUpdateSchema, body);
  if (errorResponse) return errorResponse;

  try {
    const profile = await ProfileService.updateProfile(session.ownerId, data);
    return NextResponse.json(profile, { status: 200 });
  } catch (error: any) {
    if (error instanceof NotFoundException) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    logError("PATCH /api/admin/profile failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}