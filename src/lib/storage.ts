import { createClient } from "@supabase/supabase-js";

const BUCKET = "project-images";

// lazy: ما بيكسر باقي الـ endpoints إذا المفتاح ناقص
function getClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}

export const storage = {
  getPublicUrl(path: string | null | undefined) {
    const normalizedPath = path?.trim();
    if (!normalizedPath || /^(null|undefined)$/i.test(normalizedPath)) return null;

    return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${normalizedPath}`;
  },

  async upload(path: string, buffer: Buffer) {
    const { error } = await getClient()
      .storage.from(BUCKET)
      .upload(path, buffer, { contentType: "image/webp", cacheControl: "31536000", upsert: false });
    if (error) throw new Error(`storage upload failed: ${error.message}`);
  },

  async remove(paths: string[]) {
    if (paths.length === 0) return;
    const { error } = await getClient().storage.from(BUCKET).remove(paths);
    if (error) throw new Error(`storage remove failed: ${error.message}`);
  },
};