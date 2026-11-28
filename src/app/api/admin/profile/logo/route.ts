import { NextRequest, NextResponse } from "next/server";
import { ProfileService } from "../../../../../services/ProfileService";
import { imageFileSchema } from "../../../../../types/image";
import { validate } from "../../../../../lib/validate";
import { requireAdmin } from "../../../../../lib/auth";
import { logError } from "../../../../../lib/logger";
import NotFoundException from "../../../../../exceptions/NotFoundException";
import ValidationException from "../../../../../exceptions/validation-exception";

export async function POST(request: NextRequest) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const formData = await request.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const { data: file, errorResponse } = validate(imageFileSchema, formData.get("file"));
  if (errorResponse) return errorResponse;

  try {
    const result = await ProfileService.uploadLogo(session.ownerId, file);
    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    if (error instanceof NotFoundException) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    if (error instanceof ValidationException) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    logError("POST /api/admin/profile/logo failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}