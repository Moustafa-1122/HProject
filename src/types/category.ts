import z from "zod";

export const categoryCreateSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name must be at most 50 characters"),
});
export type CategoryCreate = z.infer<typeof categoryCreateSchema>;

export const categoryIdParamSchema = z.object({
  id: z.string().trim().min(1, "Id is required"),
});
export type CategoryIdParam = z.infer<typeof categoryIdParamSchema>;