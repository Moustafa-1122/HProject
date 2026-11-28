import { NextRequest, NextResponse } from "next/server";
import { ImageService } from "../../../../../services/ImageService";
import { imageIdParamSchema } from "../../../../../types/image";
import { validate } from "../../../../../lib/validate";
import { requireAdmin } from "../../../../../lib/auth";
import { logError } from "../../../../../lib/logger";
// نفس import يلي بيستعملو ImageService بالضبط (اسم الملف عندك)
import NotFoundException from "@/src/exceptions/NotFoundException";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { data, errorResponse } = validate(imageIdParamSchema, await params);
  if (errorResponse) return errorResponse;

  try {
    await ImageService.deleteImage(data.id);
    return new NextResponse(null, { status: 204 });
  } catch (error: any) {
    if (error instanceof NotFoundException) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    logError("DELETE /api/admin/images/[id] failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}