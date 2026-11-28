import { NextRequest, NextResponse } from "next/server";
import { ImageService } from "../../../../../../services/ImageService";
import { projectIdParamSchema } from "../../../../../../types/project";
import { imageIdParamSchema, uploadImagesSchema } from "../../../../../../types/image";
import { validate } from "../../../../../../lib/validate";
import { requireAdmin } from "../../../../../../lib/auth"; // عدّل الاسم إذا غيّرتو
import { logError } from "../../../../../../lib/logger";

import ValidationException from "../../../../../../exceptions/validation-exception";
import NotFoundException from "@/src/exceptions/NotFoundException";

import { imageReorderSchema } from "../../../../../../types/image";



export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await requireAdmin(request);
  if (!session) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { data: param, errorResponse: paramError } = validate(projectIdParamSchema, await params);
  if (paramError) return paramError;

  const formData = await request.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }
  const { data: files, errorResponse } = validate(uploadImagesSchema, formData.getAll("files"));
  if (errorResponse) return errorResponse;

  try {
    const images = await ImageService.upload(param.id, files);
    return NextResponse.json({ images }, { status: 201 });
  } catch (error: any) {
    if (error instanceof NotFoundException) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    if (error instanceof ValidationException) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    logError("POST /api/admin/projects/[id]/images failed:", error);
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
  const { data, errorResponse } = validate(imageReorderSchema, body);
  if (errorResponse) return errorResponse;

  try {
    const images = await ImageService.reorder(param.id, data);
    return NextResponse.json(images, { status: 200 });
  } catch (error: any) {
    if (error instanceof NotFoundException) {
      return NextResponse.json({ error: error.message }, { status: 404 });
    }
    if (error instanceof ValidationException) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    logError("PATCH /api/admin/projects/[id]/images failed:", error);
    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }

}

