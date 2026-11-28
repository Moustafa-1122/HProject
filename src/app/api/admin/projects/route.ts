import { NextRequest, NextResponse } from "next/server";
import { ProjectService } from "../../../../services/projectService";
import { requireAdmin } from "../../../../lib/auth"; // عدّل الاسم إذا غيّرتو لـ session
import { logError } from "../../../../lib/logger";

import { validate } from "../../../../lib/validate";
import { projectCreateSchema } from "../../../../types/project";
import UniqueExecption from "../../../../exceptions/unique-exception";
import ValidationException from "../../../../exceptions/validation-exception";

export async function GET(request: NextRequest) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const projects = await ProjectService.getAllProjects();
    return NextResponse.json(projects, { status: 200 });
  } catch (error: any) {
    logError("GET /api/admin/projects failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}



export async function POST(request: NextRequest) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const { data, errorResponse } = validate(projectCreateSchema, body);
  if (errorResponse) return errorResponse;

  try {
    const project = await ProjectService.createProject(data);
    return NextResponse.json(project, { status: 201 });
  } catch (error: any) {
    if (error instanceof ValidationException) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    if (error instanceof UniqueExecption) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }
    logError("POST /api/admin/projects failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}