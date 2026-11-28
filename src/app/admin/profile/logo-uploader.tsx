"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function LogoUploader({ currentLogoUrl }: { currentLogoUrl: string | null }) {
  const router = useRouter();
  const [logoUrl, setLogoUrl] = useState(currentLogoUrl);
  const [uploading, setUploading] = useState(false);

  async function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/admin/profile/logo", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        toast.error(data?.error ?? "تعذّر رفع الشعار.");
        return;
      }

      const data = await res.json();
      setLogoUrl(data.logoUrl);
      toast.success("تم تحديث الشعار.");
      router.refresh();
    } catch {
      toast.error("تعذّر الاتصال بالخادم أثناء رفع الشعار.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div
      dir="rtl"
      className="flex flex-col items-center gap-5 rounded-xl border border-white/10 bg-[#0B0D0F] p-5 sm:flex-row"
    >
      <div className="relative size-20 shrink-0 overflow-hidden rounded-full border border-[#00C6D7]/30 bg-[#15191C]">
        {logoUrl ? (
          <Image src={logoUrl} alt="" fill sizes="80px" className="object-cover" />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-xs text-[#A4ADB2]">
            بدون شعار
          </span>
        )}
      </div>

      <div className="flex flex-col items-center gap-3 sm:items-start">
        <p className="text-sm text-[#A4ADB2]">
          {logoUrl ? "الشعار الحالي" : "لم تتم إضافة شعار بعد."}
        </p>

        <label
          className={`inline-flex h-10 cursor-pointer items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors ${
            uploading
              ? "cursor-not-allowed bg-[#454D51] text-[#A4ADB2]"
              : "bg-[#00C6D7] text-[#0B0D0F] hover:bg-[#65E5EF]"
          }`}
        >
          {uploading ? "جارٍ الرفع..." : logoUrl ? "تغيير الشعار" : "رفع الشعار"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            disabled={uploading}
            onChange={onChange}
          />
        </label>
      </div>
    </div>
  );
}