import { randomBytes } from "crypto";

// العنوان ممكن يكون عربي، فالحروف غير اللاتينية بتنشال.
// ودايماً منزيد suffix عشوائي حتى يكون الـ slug فريد ومش فاضي.

export function generateSlug(text: string, fallback = "project") {
  const base =
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || fallback;
  return `${base}-${randomBytes(3).toString("hex")}`;
}