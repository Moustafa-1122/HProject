import z from "zod";

export const publicProjectsQuerySchema = z.object({
  category: z.string().trim().min(1, "Category cannot be empty").optional(),
  // الـ query params بتجي نصوص، فـ coerce بيحوّلها لرقم
  page: z.coerce.number().int("Page must be an integer").min(1, "Page must be at least 1").default(1),
});
export type PublicProjectsQuery = z.infer<typeof publicProjectsQuerySchema>;

export const projectSlugParamSchema = z.object({
  slug: z.string().trim().min(1, "Slug is required"),
});
export type ProjectSlugParam = z.infer<typeof projectSlugParamSchema>;

export const projectCreateSchema = z.object({
  title: z.string().trim().min(2, "Title must be at least 2 characters").max(100, "Title must be at most 100 characters"),
  description: z.string().trim().max(2000, "Description must be at most 2000 characters").optional(),
  categoryId: z.string().min(1, "categoryId cannot be empty").optional(),
});
export type ProjectCreate = z.infer<typeof projectCreateSchema>;

export const projectIdParamSchema = z.object({
  id: z.string().trim().min(1, "Id is required"),
});
export type ProjectIdParam = z.infer<typeof projectIdParamSchema>;


export const projectUpdateSchema = z
  .object({
    title: z.string().trim().min(2, "Title must be at least 2 characters").max(100, "Title must be at most 100 characters"),
    description: z.string().trim().max(2000, "Description must be at most 2000 characters"),
    categoryId: z.string().min(1, "categoryId cannot be empty").nullable(), // null = إزالة التصنيف
    isPublished: z.boolean(),
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, "At least one field is required");
export type ProjectUpdate = z.infer<typeof projectUpdateSchema>;