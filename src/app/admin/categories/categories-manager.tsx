
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Tags,
  Plus,
  Trash2,
  Loader2,
  FolderOpen,
} from "lucide-react";

type Category = { id: string; name: string; slug: string };

export function CategoriesManager({
  initialCategories,
}: {
  initialCategories: Category[];
}) {
  const [categories, setCategories] = useState(initialCategories);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function addCategory(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      if (res.ok) {
        const created = await res.json();
        setCategories((prev) => [...prev, created]);
        setName("");
        toast.success("تمت إضافة التصنيف.");
      } else {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "تعذّر إضافة التصنيف.");
      }
    } catch {
      setError("حدث خطأ أثناء الاتصال بالخادم.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteCategory(category: Category) {
    setDeletingId(category.id);

    try {
      const res = await fetch(`/api/admin/categories/${category.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setCategories((prev) =>
          prev.filter((c) => c.id !== category.id)
        );
        toast.success("تم حذف التصنيف.");
      } else {
        toast.error("تعذّر حذف التصنيف.");
      }
    } catch {
      toast.error("حدث خطأ أثناء الاتصال بالخادم.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div dir="rtl" className="space-y-6">
      {/* Add Category Form */}
      <form
        onSubmit={addCategory}
        className="rounded-2xl border border-[#00C6D7]/20 bg-[#15191C] p-5 sm:p-6"
      >
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00C6D7]/20 bg-[#00C6D7]/10">
            <Plus size={19} className="text-[#65E5EF]" />
          </div>

          <div>
            <h3 className="font-bold text-[#F4F6F7]">
              إضافة تصنيف جديد
            </h3>
            <p className="mt-1 text-xs text-[#A4ADB2]">
              أنشئ تصنيفاً لتنظيم أعمال المعرض
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-2">
            <label
              htmlFor="category-name"
              className="text-sm font-medium text-[#D7E0E2]"
            >
              اسم التصنيف
            </label>

            <Input
              id="category-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              minLength={2}
              maxLength={50}
              required
              placeholder="مثال: مطاعم"
              className="h-11 border-[#00C6D7]/20 bg-[#0B0D0F] text-[#F4F6F7] placeholder:text-[#77828A] focus-visible:border-[#00C6D7] focus-visible:ring-[#00C6D7]/20"
            />
          </div>

          <Button
            type="submit"
            disabled={saving}
            className="h-11 gap-2 bg-[#00C6D7] px-6 font-semibold text-[#0B0D0F] transition-all hover:bg-[#65E5EF] disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                جارٍ الإضافة...
              </>
            ) : (
              <>
                <Plus size={17} />
                إضافة التصنيف
              </>
            )}
          </Button>
        </div>

        {error && (
          <p className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </p>
        )}
      </form>

      {/* Categories List */}
      <div className="overflow-hidden rounded-2xl border border-[#00C6D7]/20 bg-[#15191C]">
        <div className="flex items-center justify-between border-b border-[#00C6D7]/15 px-5 py-4">
          <div className="flex items-center gap-3">
            <Tags size={19} className="text-[#00C6D7]" />
            <h3 className="font-bold text-[#F4F6F7]">
              التصنيفات الحالية
            </h3>
          </div>

          <span className="rounded-full border border-[#00C6D7]/20 bg-[#00C6D7]/10 px-3 py-1 text-xs font-semibold text-[#65E5EF]">
            {categories.length} تصنيف
          </span>
        </div>

        {categories.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00C6D7]/20 bg-[#00C6D7]/10">
              <FolderOpen size={25} className="text-[#00C6D7]" />
            </div>

            <p className="font-semibold text-[#F4F6F7]">
              لا توجد تصنيفات بعد
            </p>

            <p className="mt-2 text-sm text-[#A4ADB2]">
              أضف أول تصنيف لتنظيم أعمال المعرض.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#00C6D7]/10">
            {categories.map((category, index) => (
              <li
                key={category.id}
                className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-200 hover:bg-[#00C6D7]/[0.04]"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#00C6D7]/15 bg-[#0B0D0F] text-xs font-semibold text-[#00C6D7]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#F4F6F7]">
                      {category.name}
                    </p>
                    <p className="mt-1 truncate text-xs text-[#A4ADB2]">
                      {category.slug}
                    </p>
                  </div>
                </div>

                <AlertDialog>
                  <AlertDialogTrigger
                    render={
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={deletingId === category.id}
                        className="shrink-0 gap-2 border-red-500/20 bg-red-500/[0.04] text-red-400 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
                      />
                    }
                  >
                    <Trash2 size={15} />
                    حذف
                  </AlertDialogTrigger>

                  <AlertDialogContent
                    dir="rtl"
                    className="border border-[#00C6D7]/20 bg-[#15191C] text-[#F4F6F7]"
                  >
                    <AlertDialogHeader>
                      <AlertDialogTitle className="text-[#F4F6F7]">
                        حذف "{category.name}"؟
                      </AlertDialogTitle>

                      <AlertDialogDescription className="text-[#A4ADB2]">
                        الأعمال المرتبطة بهذا التصنيف ستبقى، لكن بدون تصنيف.
                      </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                      <AlertDialogCancel className="border-[#00C6D7]/20 bg-transparent text-[#D7E0E2] hover:bg-[#00C6D7]/10 hover:text-[#F4F6F7]">
                        إلغاء
                      </AlertDialogCancel>

                      <AlertDialogAction
                        onClick={() => deleteCategory(category)}
                        className="gap-2 bg-red-600 text-white hover:bg-red-700"
                      >
                        <Trash2 size={15} />
                        تأكيد الحذف
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
