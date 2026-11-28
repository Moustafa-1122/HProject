
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Loader2, Save, FileText, FolderOpen } from "lucide-react";

type Category = { id: string; name: string; slug: string };

type Project = {
  id: string;
  title: string;
  description: string | null;
  categoryId: string | null;
  isPublished: boolean;
};

export function ProjectForm({
  categories,
  project,
}: {
  categories: Category[];
  project?: Project;
}) {
  const router = useRouter();

  const [title, setTitle] = useState(project?.title ?? "");
  const [description, setDescription] = useState(project?.description ?? "");
  const [categoryId, setCategoryId] = useState(project?.categoryId ?? "");
  const [isPublished, setIsPublished] = useState(project?.isPublished ?? false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();

    setSaving(true);
    setError(null);

    const body: Record<string, unknown> = {
      title,
      description: description || undefined,
    };

    if (project) {
      // التعديل: ممكن نمسح التصنيف صراحة بـ null
      body.categoryId = categoryId || null;
      body.isPublished = isPublished;
    } else if (categoryId) {
      // الإنشاء: ما منبعت المفتاح إذا ما في تصنيف مختار
      body.categoryId = categoryId;
    }

    try {
      const res = await fetch(
        project
          ? `/api/admin/projects/${project.id}`
          : "/api/admin/projects",
        {
          method: project ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      );

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "تعذّر حفظ العمل.");
        setSaving(false);
        return;
      }

      if (!project) {
        const created = await res.json();

        toast.success("تم إنشاء العمل. أضف الصور الآن.");
        router.push(`/admin/projects/${created.id}`);
        return;
      }

      toast.success("تم حفظ التعديلات.");
      router.refresh();
    } catch {
      setError("تعذّر الاتصال بالخادم. حاول مرة أخرى.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7">

      {/* Title */}
      <div className="space-y-3">
        <Label
          htmlFor="title"
          className="flex items-center gap-2 text-sm font-semibold text-[#E8E0D2]"
        >
          عنوان العمل
          <span className="text-red-400">*</span>
        </Label>

        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          minLength={2}
          maxLength={100}
          required
          placeholder="أدخل عنوان العمل..."
          className="
            h-12 rounded-xl
            border border-white/10
            bg-[#0B0D0F]
            px-4
            text-[#F4F6F7]
            placeholder:text-[#77828A]
            transition-all duration-300
            focus-visible:border-[#00C6D7]/60
            focus-visible:ring-2
            focus-visible:ring-[#00C6D7]/20
          "
        />

        <p className="text-xs text-[#77828A]">
          أدخل عنواناً واضحاً للعمل، من حرفين إلى 100 حرف.
        </p>
      </div>

      {/* Description */}
      <div className="space-y-3">
        <Label
          htmlFor="description"
          className="flex items-center gap-2 text-sm font-semibold text-[#E8E0D2]"
        >
          <FileText className="h-4 w-4 text-[#00C6D7]" />
          وصف العمل
        </Label>

        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={2000}
          rows={5}
          placeholder="اكتب وصفاً مختصراً عن العمل..."
          className="
            min-h-32 resize-y rounded-xl
            border border-white/10
            bg-[#0B0D0F]
            px-4 py-3
            leading-7 text-[#F4F6F7]
            placeholder:text-[#77828A]
            transition-all duration-300
            focus-visible:border-[#00C6D7]/60
            focus-visible:ring-2
            focus-visible:ring-[#00C6D7]/20
          "
        />

        <div className="text-left text-xs text-[#77828A]" dir="ltr">
          {description.length} / 2000
        </div>
      </div>

      {/* Category */}
      <div className="space-y-3">
        <Label
          htmlFor="category"
          className="flex items-center gap-2 text-sm font-semibold text-[#E8E0D2]"
        >
          <FolderOpen className="h-4 w-4 text-[#00C6D7]" />
          التصنيف
        </Label>

        <Select
          value={categoryId || "none"}
          onValueChange={(v) =>
            setCategoryId(!v || v === "none" ? "" : v)
          }
        >
          <SelectTrigger
            id="category"
            className="
              h-12 w-full rounded-xl
              border border-white/10
              bg-[#0B0D0F]
              px-4 text-[#F4F6F7]
              transition-all duration-300
              focus:border-[#00C6D7]/60
              focus:ring-2 focus:ring-[#00C6D7]/20
            "
          >
            <SelectValue placeholder="اختر التصنيف" />
          </SelectTrigger>

          <SelectContent
            className="
              border border-[#00C6D7]/20
              bg-[#15191C]
              text-[#F4F6F7]
            "
          >
            <SelectItem
              value="none"
              className="cursor-pointer focus:bg-[#00C6D7]/10 focus:text-[#65E5EF]"
            >
              بدون تصنيف
            </SelectItem>

            {categories.map((c) => (
              <SelectItem
                key={c.id}
                value={c.id}
                className="cursor-pointer focus:bg-[#00C6D7]/10 focus:text-[#65E5EF]"
              >
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <p className="text-xs text-[#77828A]">
          يمكنك اختيار التصنيف المناسب للعمل أو تركه بدون تصنيف.
        </p>
      </div>

      {/* Publish Switch - Edit only */}
      {project && (
        <div
          className="
            flex items-center justify-between gap-4
            rounded-xl border border-[#00C6D7]/20
            bg-[#0B0D0F] p-4 sm:p-5
          "
        >
          <div className="space-y-1">
            <p className="font-semibold text-[#F4F6F7]">
              نشر العمل
            </p>

            <p className="text-sm text-[#A4ADB2]">
              {isPublished
                ? "العمل ظاهر للزوار حالياً."
                : "العمل مخفي عن الزوار حالياً."}
            </p>
          </div>

          <Switch
            checked={isPublished}
            onCheckedChange={setIsPublished}
            className="
              data-[state=checked]:bg-[#00C6D7]
              data-[state=unchecked]:bg-[#454D51]
            "
            aria-label="نشر العمل"
          />
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="
            rounded-xl border border-red-500/20
            bg-red-500/10 px-4 py-3
            text-sm leading-6 text-red-400
          "
        >
          {error}
        </div>
      )}

      {/* Submit Button */}
      <div className="border-t border-white/[0.08] pt-6">
        <Button
          type="submit"
          disabled={saving}
          className="
            h-12 w-full gap-2 rounded-xl
            bg-[#00C6D7]
            text-sm font-bold text-[#0B0D0F]
            shadow-lg shadow-[#00C6D7]/10
            transition-all duration-300
            hover:bg-[#65E5EF]
            hover:shadow-[#00C6D7]/20
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              جارٍ الحفظ...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              {project ? "حفظ التعديلات" : "إنشاء العمل"}
            </>
          )}
        </Button>
      </div>

    </form>
  );
}
