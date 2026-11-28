
"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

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
  Upload,
  ImagePlus,
  Trash2,
  ChevronRight,
  ChevronLeft,
  Star,
  Loader2,
  Images,
} from "lucide-react";

type ProjectImage = {
  id: string;
  url: string | null;
  isCover: boolean;
  sortOrder: number;
};

export function ImageManager({
  projectId,
  initialImages,
}: {
  projectId: string;
  initialImages: ProjectImage[];
}) {
  const [images, setImages] = useState(
    [...initialImages].sort((a, b) => a.sortOrder - b.sortOrder)
  );

  const [uploading, setUploading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  async function onUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const files = event.target.files;

    if (!files || files.length === 0) return;

    if (images.length + files.length > 10) {
      toast.error("يمكنك رفع 10 صور كحد أقصى.");
      event.target.value = "";
      return;
    }

    setUploading(true);

    const formData = new FormData();

    for (const file of files) {
      formData.append("files", file);
    }

    try {
      const res = await fetch(
        `/api/admin/projects/${projectId}/images`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (res.ok) {
        const data = await res.json();

        setImages((prev) =>
          [...prev, ...data.images].sort(
            (a, b) => a.sortOrder - b.sortOrder
          )
        );

        toast.success("تم رفع الصور بنجاح.");
      } else {
        const data = await res.json().catch(() => null);
        toast.error(data?.error ?? "تعذّر رفع الصور.");
      }
    } catch {
      toast.error("تعذّر الاتصال بالخادم أثناء رفع الصور.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  async function saveOrder(next: ProjectImage[], coverId?: string) {
    try {
      const res = await fetch(
        `/api/admin/projects/${projectId}/images`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            order: next.map((img) => img.id),
            coverId,
          }),
        }
      );

      if (res.ok) {
        const data: ProjectImage[] = await res.json();

        setImages(
          [...data].sort((a, b) => a.sortOrder - b.sortOrder)
        );

        return true;
      }

      toast.error("تعذّر تحديث ترتيب الصور.");
      return false;
    } catch {
      toast.error("تعذّر الاتصال بالخادم.");
      return false;
    }
  }

  async function move(index: number, direction: -1 | 1) {
    const target = index + direction;

    if (target < 0 || target >= images.length) return;

    const previous = [...images];
    const next = [...images];

    [next[index], next[target]] = [
      next[target],
      next[index],
    ];

    setImages(next);

    const success = await saveOrder(next);

    if (!success) {
      setImages(previous);
    }
  }

  async function setCover(image: ProjectImage) {
    setBusyId(image.id);

    const success = await saveOrder(images, image.id);

    if (success) {
      toast.success("تم تعيين صورة الغلاف.");
    }

    setBusyId(null);
  }

  async function deleteImage(image: ProjectImage) {
    setBusyId(image.id);

    try {
      const res = await fetch(
        `/api/admin/images/${image.id}`,
        { method: "DELETE" }
      );

      if (res.ok) {
        setImages((prev) =>
          prev.filter((img) => img.id !== image.id)
        );

        toast.success("تم حذف الصورة.");
      } else {
        toast.error("تعذّر حذف الصورة.");
      }
    } catch {
      toast.error("تعذّر الاتصال بالخادم.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div dir="rtl" className="space-y-6">

      {/* Upload Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00C6D7]/20 bg-[#00C6D7]/10">
            <Images className="h-5 w-5 text-[#65E5EF]" />
          </div>

          <div>
            <h3 className="font-bold text-[#F4F6F7]">
              معرض الصور
            </h3>

            <p className="mt-1 text-sm text-[#A4ADB2]">
              {images.length} من أصل 10 صور
            </p>
          </div>
        </div>

        <label
          className={`
            inline-flex h-11 cursor-pointer items-center justify-center
            gap-2 rounded-xl px-5 text-sm font-bold
            transition-all duration-300
            ${
              uploading || images.length >= 10
                ? "cursor-not-allowed bg-[#454D51] text-[#A4ADB2]"
                : "bg-[#00C6D7] text-[#0B0D0F] shadow-lg shadow-[#00C6D7]/10 hover:bg-[#65E5EF]"
            }
          `}
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}

          {uploading ? "جارٍ رفع الصور..." : "رفع صور"}

          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="hidden"
            disabled={uploading || images.length >= 10}
            onChange={onUpload}
          />
        </label>
      </div>

      {/* Upload Information */}
      <div className="flex items-start gap-3 rounded-xl border border-[#00C6D7]/15 bg-[#00C6D7]/[0.05] p-4">
        <ImagePlus className="mt-0.5 h-5 w-5 shrink-0 text-[#00C6D7]" />

        <div className="text-sm leading-6 text-[#A39C90]">
          <p className="font-semibold text-[#65E5EF]">
            ملاحظات رفع الصور
          </p>

          <p className="mt-1">
            يمكنك رفع صور بصيغة JPG أو PNG أو WEBP.
            الحد الأقصى هو 10 صور لكل عمل.
          </p>
        </div>
      </div>

      {/* Empty State */}
      {images.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#00C6D7]/30 bg-[#0B0D0F] px-5 py-14 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00C6D7]/20 bg-[#00C6D7]/10">
            <ImagePlus className="h-7 w-7 text-[#00C6D7]" />
          </div>

          <h3 className="font-bold text-[#F4F6F7]">
            لا توجد صور بعد
          </h3>

          <p className="mt-2 max-w-xs text-sm leading-6 text-[#A4ADB2]">
            ابدأ برفع الصور حتى تظهر ضمن معرض هذا العمل.
          </p>
        </div>
      ) : (

        /* Images Grid */
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => {
            const isBusy = busyId === image.id;

            return (
              <li
                key={image.id}
                className="
                  group overflow-hidden rounded-2xl
                  border border-white/[0.08]
                  bg-[#0B0D0F]
                  transition-all duration-300
                  hover:border-[#00C6D7]/40
                  hover:shadow-xl hover:shadow-black/20
                "
              >

                {/* Image Preview */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#242424]">

                  {image.url ? (
                    <Image
                      src={image.url}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="
                        object-cover
                        transition-transform duration-500
                        group-hover:scale-105
                      "
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <ImagePlus className="h-10 w-10 text-[#77828A]" />
                    </div>
                  )}

                  {/* Image Number */}
                  <span className="absolute left-3 top-3 flex h-7 min-w-7 items-center justify-center rounded-lg border border-white/10 bg-black/70 px-2 text-xs font-semibold text-white backdrop-blur-sm">
                    {index + 1}
                  </span>

                  {/* Cover Badge */}
                  {image.isCover && (
                    <span className="
                      absolute right-3 top-3
                      inline-flex items-center gap-1.5
                      rounded-full border border-[#65E5EF]/30
                      bg-[#15191C]/90 px-3 py-1.5
                      text-xs font-bold text-[#65E5EF]
                      backdrop-blur-sm
                    ">
                      <Star className="h-3 w-3 fill-current" />
                      صورة الغلاف
                    </span>
                  )}

                  {/* Busy Overlay */}
                  {isBusy && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                      <Loader2 className="h-7 w-7 animate-spin text-[#65E5EF]" />
                    </div>
                  )}
                </div>

                {/* Image Actions */}
                <div className="space-y-3 p-3">

                  {/* Reorder */}
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={index === 0 || isBusy}
                      onClick={() => move(index, -1)}
                      className="
                        h-9 flex-1 gap-1.5 rounded-lg
                        border-white/10 bg-white/[0.03]
                        text-xs text-[#D5CFC4]
                        hover:border-[#00C6D7]/40
                        hover:bg-[#00C6D7]/10
                        hover:text-[#65E5EF]
                        disabled:opacity-30
                      "
                    >
                      <ChevronRight className="h-4 w-4" />
                      السابق
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={index === images.length - 1 || isBusy}
                      onClick={() => move(index, 1)}
                      className="
                        h-9 flex-1 gap-1.5 rounded-lg
                        border-white/10 bg-white/[0.03]
                        text-xs text-[#D5CFC4]
                        hover:border-[#00C6D7]/40
                        hover:bg-[#00C6D7]/10
                        hover:text-[#65E5EF]
                        disabled:opacity-30
                      "
                    >
                      التالي
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Cover Action */}
                  {!image.isCover && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={isBusy}
                      onClick={() => setCover(image)}
                      className="
                        h-9 w-full gap-2 rounded-lg
                        border-[#00C6D7]/25
                        bg-[#00C6D7]/[0.06]
                        text-xs text-[#65E5EF]
                        hover:border-[#00C6D7]/50
                        hover:bg-[#00C6D7]/15
                        hover:text-[#F4F6F7]
                      "
                    >
                      <Star className="h-3.5 w-3.5" />
                      تعيين كغلاف
                    </Button>
                  )}

                  {/* Delete */}
                  <AlertDialog>
                    <AlertDialogTrigger
                      render={
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={isBusy}
                          className="
                            h-9 w-full gap-2 rounded-lg
                            border-red-500/20
                            bg-red-500/[0.04]
                            text-xs text-red-400
                            hover:border-red-500/40
                            hover:bg-red-500/10
                            hover:text-red-300
                          "
                        />
                      }
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      حذف الصورة
                    </AlertDialogTrigger>

                    <AlertDialogContent
                      dir="rtl"
                      className="
                        border border-[#00C6D7]/20
                        bg-[#15191C]
                        text-[#F4F6F7]
                      "
                    >
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-[#F4F6F7]">
                          حذف هذه الصورة؟
                        </AlertDialogTitle>

                        <AlertDialogDescription className="leading-7 text-[#A39C90]">
                          سيتم حذف الصورة نهائياً من هذا العمل.
                          لا يمكن التراجع عن هذا الإجراء.
                        </AlertDialogDescription>
                      </AlertDialogHeader>

                      <AlertDialogFooter>
                        <AlertDialogCancel
                          className="
                            rounded-xl border-white/10
                            bg-white/5 text-[#D5CFC4]
                            hover:bg-white/10 hover:text-white
                          "
                        >
                          إلغاء
                        </AlertDialogCancel>

                        <AlertDialogAction
                          disabled={isBusy}
                          onClick={() => deleteImage(image)}
                          className="
                            rounded-xl bg-red-600
                            text-white hover:bg-red-700
                          "
                        >
                          حذف نهائي
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>

                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs text-[#77828A]">
        <span>إدارة صور العمل</span>
        <span>{images.length} / 10 صور</span>
      </div>

    </div>
  );
}
