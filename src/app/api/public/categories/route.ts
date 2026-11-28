import { logError } from "@/src/lib/logger";
import { CategoryService } from "@/src/services/categoryService";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    const categories = await CategoryService.getPublicCategories();
    return NextResponse.json(categories, { status: 200 });
  } catch (error: any) {
    logError("GET /api/public/categories failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}