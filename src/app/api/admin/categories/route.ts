import { NextRequest, NextResponse } from "next/server";

import { categoryCreateSchema } from "../../../../types/category";
import { validate } from "../../../../lib/validate";
import { requireAdmin } from "../../../../lib/auth";
import { logError } from "../../../../lib/logger";
import UniqueExecption from "../../../../exceptions/unique-exception";
import { CategoryService } from "@/src/services/categoryService";

export async function POST(request: NextRequest) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const { data, errorResponse } = validate(categoryCreateSchema, body);
  if (errorResponse) return errorResponse;

  try {
    const category = await CategoryService.createCategory(data);
    return NextResponse.json(category, { status: 201 });
  } catch (error: any) {
    if (error instanceof UniqueExecption) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    logError("POST /api/admin/categories failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}