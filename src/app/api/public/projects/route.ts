import { NextRequest, NextResponse } from "next/server";

import { publicProjectsQuerySchema } from "../../../../types/project";
import { validate } from "../../../../lib/validate";
import { logError } from "../../../../lib/logger";
import { ProjectService } from "@/src/services/projectService";

export async function GET(request: NextRequest) {
  const query = Object.fromEntries(request.nextUrl.searchParams);
  const { data, errorResponse } = validate(publicProjectsQuerySchema, query);
  if (errorResponse) return errorResponse;

  try {
    const projects = await ProjectService.getPublishedProjects(data);
    return NextResponse.json(projects, { status: 200 });
  } catch (error: any) {
    logError("GET /api/public/projects failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}