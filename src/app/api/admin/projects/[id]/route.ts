import { NextRequest, NextResponse } from "next/server";
import { ProjectService } from "../../../../../services/projectService";

import { validate } from "../../../../../lib/validate";
import { requireAdmin } from "../../../../../lib/auth"; // عدّل الاسم إذا غيّرتو
import { logError } from "../../../../../lib/logger";
import NotFoundException from "@/src/exceptions/NotFoundException";
import { projectIdParamSchema } from "@/src/types/project";

import { projectUpdateSchema } from "../../../../../types/project";
import ValidationException from "../../../../../exceptions/validation-exception";


export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { data, errorResponse } = validate(projectIdParamSchema, await params);
  if (errorResponse) return errorResponse;

  try {
    const project = await ProjectService.getProjectById(data.id);
    return NextResponse.json(project, { status: 200 });
  } catch (error: any) {
    if (error instanceof NotFoundException) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    logError("GET /api/admin/projects/[id] failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}




export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { data: param, errorResponse: paramError } = validate(projectIdParamSchema, await params);
  if (paramError) return paramError;

  const body = await request.json().catch(() => null);
  const { data, errorResponse } = validate(projectUpdateSchema, body);
  if (errorResponse) return errorResponse;

  try {
    const project = await ProjectService.updateProject(param.id, data);
    return NextResponse.json(project, { status: 200 });
  } catch (error: any) {
    if (error instanceof NotFoundException) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    if (error instanceof ValidationException) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    logError("PATCH /api/admin/projects/[id] failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { data, errorResponse } = validate(projectIdParamSchema, await params);
  if (errorResponse) return errorResponse;

  try {
    await ProjectService.deleteProject(data.id);
    return new NextResponse(null, { status: 204 });
  } catch (error: any) {
    if (error instanceof NotFoundException) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    logError("DELETE /api/admin/projects/[id] failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}