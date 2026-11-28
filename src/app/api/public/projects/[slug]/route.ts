import { NextRequest, NextResponse } from "next/server";


import { validate } from "../../../../../lib/validate";
import { logError } from "../../../../../lib/logger";
import { ProjectService } from "@/src/services/projectService";
import NotFoundException from "@/src/exceptions/NotFoundException";
import { projectSlugParamSchema } from "@/src/types/project";


export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { data, errorResponse } = validate(projectSlugParamSchema, await params);
  if (errorResponse) return errorResponse;

  try {
    const project = await ProjectService.getPublishedProjectBySlug(data.slug);
    return NextResponse.json(project, { status: 200 });
  } catch (error: any) {
    if (error instanceof NotFoundException) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    logError("GET /api/public/projects/[slug] failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}