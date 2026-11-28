import z from "zod";

const MAX_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const imageFileSchema = z
  .instanceof(File, { message: "Invalid file" })
  .refine((f) => ALLOWED_TYPES.includes(f.type), "Only jpeg, png, webp are allowed")
  .refine((f) => f.size <= MAX_SIZE, "Image must be at most 10MB");

export const uploadImagesSchema = z
  .array(imageFileSchema)
  .min(1, "At least one image is required")
  .max(10, "Max 10 images per request");


  export const imageReorderSchema = z
  .object({
    order: z.array(z.string().min(1)).min(1, "Order is required"),
    coverId: z.string().min(1).optional(),
  })
  .refine((d) => new Set(d.order).size === d.order.length, "Order contains duplicate ids")
  .refine((d) => !d.coverId || d.order.includes(d.coverId), "coverId must be one of the ordered images");
export type ImageReorder = z.infer<typeof imageReorderSchema>;


export const imageIdParamSchema = z.object({
  id: z.string().trim().min(1, "Id is required"),
});

export type ImageIdParam = z.infer<typeof imageIdParamSchema>;