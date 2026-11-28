import sharp from "sharp";
import { randomUUID } from "crypto";
import { imageRepository } from "../repository/image-repository";
import { projectRepository } from "../repository/project-repository";
import { storage } from "../lib/storage";

import ValidationException from "../exceptions/validation-exception";
import NotFoundException from "../exceptions/NotFoundException";
import { logError } from "../lib/logger";
 import { ImageReorder } from "../types/image";

const MAX_IMAGES_PER_PROJECT = 10;

export class ImageService {
  static async upload(projectId: string, files: File[]) {
    if (!(await projectRepository.exists(projectId))) {
      throw new NotFoundException("project not found");
    }

    const existing = await imageRepository.countByProject(projectId);
    if (existing + files.length > MAX_IMAGES_PER_PROJECT) {
      throw new ValidationException(`max ${MAX_IMAGES_PER_PROJECT} images per project`);
    }

    const uploadedPaths: string[] = [];
    try {
      const rows = [];
      for (const [i, file] of files.entries()) {
        let buffer: Buffer;
        try {
          buffer = await sharp(Buffer.from(await file.arrayBuffer()))
            .rotate() // يصلّح اتجاه صور الجوال (EXIF)
            .resize({ width: 1600, withoutEnlargement: true })
            .webp({ quality: 80 })
            .toBuffer();
        } catch {
          throw new ValidationException("invalid image file");
        }

        const path = `projects/${projectId}/${randomUUID()}.webp`;
        await storage.upload(path, buffer);
        uploadedPaths.push(path);

        rows.push({
          projectId,
          url: path,
          isCover: existing === 0 && i === 0, // أول صورة بالعمل = الغلاف
          sortOrder: existing + i,
        });
      }

      const created = await imageRepository.createMany(rows);
      return created.map((img) => ({ ...img, url: storage.getPublicUrl(img.url) }));
    } catch (error) {
  await storage.remove(uploadedPaths).catch(() => {});
  if (error instanceof ValidationException) throw error;
  logError("ImageService.upload failed:", error); // ← سطر جديد
  throw new Error("failed to upload images");
}
  }

 

static async reorder(projectId: string, data: ImageReorder) {
  if (!(await projectRepository.exists(projectId))) {
    throw new NotFoundException("project not found");
  }

  // لازم القائمة تحتوي كل صور العمل، مرة وحدة لكل صورة، وما فيها صورة من عمل تاني
  const existingIds = await imageRepository.findIdsByProject(projectId);
  const sameSet =
    existingIds.length === data.order.length &&
    data.order.every((id) => existingIds.includes(id));
  if (!sameSet) {
    throw new ValidationException("order must include all project images exactly once");
  }

  await imageRepository.reorder(projectId, data.order, data.coverId);

  const images = await imageRepository.listByProject(projectId);
  return images.map((img) => ({ ...img, url: storage.getPublicUrl(img.url) }));
}

static async deleteImage(imageId: string) {
  const image = await imageRepository.findById(imageId);
  if (!image) {
    throw new NotFoundException("image not found");
  }

  await imageRepository.delete(imageId);

  // نعيد ترقيم الباقي، وإذا كانت المحذوفة هي الغلاف، أول وحدة بالباقي بتصير الغلاف
  const remaining = await imageRepository.listByProject(image.projectId);
  if (remaining.length > 0) {
    await imageRepository.reorder(
      image.projectId,
      remaining.map((r) => r.id),
      image.isCover ? remaining[0].id : undefined
    );
  }

  // الملف آخر شي: إذا فشل حذفو من الـ Storage ما منفشّل الطلب، بس منسجّل
  try {
    await storage.remove([image.url]);
  } catch (error) {
    logError(`failed to remove file from storage: ${image.url}`, error);
  }
}

}