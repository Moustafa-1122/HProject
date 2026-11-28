import z from "zod";

const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9]{7,15}$/, "Invalid phone number")
  .nullable(); // null = مسح الرقم

export const profileUpdateSchema = z
  .object({
    businessName: z.string().trim().min(2, "Business name must be at least 2 characters").max(100, "Business name must be at most 100 characters"),
    bio: z.string().trim().max(1000, "Bio must be at most 1000 characters").nullable(),
    phone,
    whatsapp: phone,
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, "At least one field is required");
export type ProfileUpdate = z.infer<typeof profileUpdateSchema>;