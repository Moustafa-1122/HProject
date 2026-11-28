import { NextRequest, NextResponse } from "next/server";

import { categoryIdParamSchema } from "../../../../../types/category";
import { validate } from "../../../../../lib/validate";
import { requireAdmin } from "../../../../../lib/auth";
import { logError } from "../../../../../lib/logger";
import NotFoundException from "../../../../../exceptions/NotFoundException";
import { CategoryService } from "@/src/services/categoryService";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { data, errorResponse } = validate(categoryIdParamSchema, await params);
  if (errorResponse) return errorResponse;

  try {
    await CategoryService.deleteCategory(data.id);
    return new NextResponse(null, { status: 204 });
  } catch (error: any) {
    if (error instanceof NotFoundException) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    logError("DELETE /api/admin/categories/[id] failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}