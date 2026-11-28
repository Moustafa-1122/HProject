
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Store,
  FileText,
  Phone,
  MessageCircle,
  Save,
  Loader2,
} from "lucide-react";

type Profile = {
  businessName: string;
  bio: string | null;
  phone: string | null;
  whatsapp: string | null;
};

export function ProfileForm({ profile }: { profile: Profile | null }) {
  const router = useRouter();
  const [businessName, setBusinessName] = useState(
    profile?.businessName ?? ""
  );
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [phone, setPhone] = useState(profile?.phone ?? "");
  const [whatsapp, setWhatsapp] = useState(profile?.whatsapp ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName,
          bio: bio || null,
          phone: phone || null,
          whatsapp: whatsapp || null,
        }),
      });

      if (res.ok) {
        toast.success("تم حفظ معلومات المحل.");
        router.push("/admin");
        router.refresh(); 
      } else {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "تعذّر حفظ المعلومات.");
      }
    } catch {
      setError("حدث خطأ أثناء الاتصال بالخادم.");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "h-11 border-[#00C6D7]/20 bg-[#0B0D0F] text-[#F4F6F7] placeholder:text-[#77828A] focus-visible:border-[#00C6D7] focus-visible:ring-[#00C6D7]/20";

  const labelClass = "text-sm font-medium text-[#D7E0E2]";

  return (
    <form onSubmit={onSubmit} dir="rtl" className="space-y-6">

      {/* Business Name */}
      <div className="space-y-2">
        <Label
          htmlFor="businessName"
          className={labelClass}
        >
          <span className="inline-flex items-center gap-2">
            <Store size={16} className="text-[#00C6D7]" />
            اسم المحل
          </span>
        </Label>

        <Input
          id="businessName"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          minLength={2}
          maxLength={100}
          required
          placeholder="أدخل اسم المحل"
          className={inputClass}
        />
      </div>

      {/* Bio */}
      <div className="space-y-2">
        <Label
          htmlFor="bio"
          className={labelClass}
        >
          <span className="inline-flex items-center gap-2">
            <FileText size={16} className="text-[#00C6D7]" />
            نبذة عن المحل
          </span>
        </Label>

        <Textarea
          id="bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          maxLength={1000}
          rows={5}
          placeholder="اكتب نبذة قصيرة عن المحل والخدمات التي تقدمها..."
          className="min-h-[120px] resize-y border-[#00C6D7]/20 bg-[#0B0D0F] leading-7 text-[#F4F6F7] placeholder:text-[#77828A] focus-visible:border-[#00C6D7] focus-visible:ring-[#00C6D7]/20"
        />

        <p className="text-left text-xs text-[#A4ADB2]">
          {bio.length}/1000
        </p>
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <Label
          htmlFor="phone"
          className={labelClass}
        >
          <span className="inline-flex items-center gap-2">
            <Phone size={16} className="text-[#00C6D7]" />
            رقم الهاتف
          </span>
        </Label>

        <Input
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          dir="ltr"
          placeholder="+9617xxxxxxx"
          className={inputClass}
        />
      </div>

      {/* WhatsApp */}
      <div className="space-y-2">
        <Label
          htmlFor="whatsapp"
          className={labelClass}
        >
          <span className="inline-flex items-center gap-2">
            <MessageCircle size={16} className="text-[#00C6D7]" />
            رقم الواتساب
          </span>
        </Label>

        <Input
          id="whatsapp"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          dir="ltr"
          placeholder="+9617xxxxxxx"
          className={inputClass}
        />

        <p className="text-xs text-[#A4ADB2]">
          أدخل الرقم مع رمز الدولة، مثلاً +961.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
          <p className="text-sm font-medium text-red-400">
            {error}
          </p>
        </div>
      )}

      {/* Submit */}
      <div className="flex justify-start border-t border-[#00C6D7]/15 pt-5">
        <Button
          type="submit"
          disabled={saving}
          className="h-11 min-w-36 gap-2 bg-[#00C6D7] px-7 font-bold text-[#0B0D0F] transition-all hover:bg-[#65E5EF] disabled:opacity-60"
        >
          {saving ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              جارٍ الحفظ...
            </>
          ) : (
            <>
              <Save size={17} />
              حفظ المعلومات
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
