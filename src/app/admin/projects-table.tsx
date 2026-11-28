
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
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

import { Trash2, ExternalLink, Loader2, FolderKanban } from "lucide-react";

type Project = {
  id: string;
  title: string;
  slug: string;
  isPublished: boolean;
  categoryId: string | null;
  createdAt: string | Date;
};

export function ProjectsTable({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  const router = useRouter();

  const [projects, setProjects] = useState(initialProjects);
  const [pendingId, setPendingId] = useState<string | null>(null);

  async function togglePublish(project: Project) {
    setPendingId(project.id);

    const next = !project.isPublished;

    // Optimistic update
    setProjects((prev) =>
      prev.map((p) =>
        p.id === project.id ? { ...p, isPublished: next } : p
      )
    );

    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isPublished: next }),
      });

      if (!res.ok) {
        // Rollback
        setProjects((prev) =>
          prev.map((p) =>
            p.id === project.id
              ? { ...p, isPublished: !next }
              : p
          )
        );

        toast.error("تعذّر تحديث حالة النشر.");
      } else {
        toast.success(next ? "تم نشر العمل." : "تم إخفاء العمل.");
        router.refresh();
      }
    } catch {
      // Rollback
      setProjects((prev) =>
        prev.map((p) =>
          p.id === project.id
            ? { ...p, isPublished: !next }
            : p
        )
      );

      toast.error("تعذّر الاتصال بالخادم.");
    } finally {
      setPendingId(null);
    }
  }

  async function deleteProject(project: Project) {
    setPendingId(project.id);

    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setProjects((prev) =>
          prev.filter((p) => p.id !== project.id)
        );

        toast.success("تم حذف العمل.");
        router.refresh();
      } else {
        toast.error("تعذّر حذف العمل.");
      }
    } catch {
      toast.error("تعذّر الاتصال بالخادم.");
    } finally {
      setPendingId(null);
    }
  }

  // Empty state
  if (projects.length === 0) {
    return (
      <div
        className="
          flex flex-col items-center justify-center
          rounded-2xl border border-[#00C6D7]/20
          bg-[#15191C] px-6 py-14 text-center
        "
      >
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00C6D7]/10">
          <FolderKanban className="h-6 w-6 text-[#65E5EF]" />
        </div>

        <h3 className="text-lg font-bold text-[#F4F6F7]">
          لا توجد أعمال بعد
        </h3>

        <p className="mt-2 text-sm text-[#A4ADB2]">
          ابدأ بإضافة أول عمل إلى معرضك.
        </p>
      </div>
    );
  }

  return (
    <div
      dir="rtl"
      className="
        overflow-hidden rounded-2xl
        border border-[#00C6D7]/20
        bg-[#15191C]
        shadow-xl shadow-black/10
      "
    >
      {/* Table Header */}
      <div
        className="
          flex items-center justify-between gap-4
          border-b border-white/10
          bg-[#1A1F22]
          px-5 py-5 sm:px-7
        "
      >
        <div>
          <h2 className="text-lg font-bold text-[#F4F6F7]">
            جميع الأعمال
          </h2>

          <p className="mt-1 text-sm text-[#8D989D]">
            عرض وإدارة المشاريع الموجودة في المعرض.
          </p>
        </div>

        <Badge
          className="
            rounded-full border border-[#00C6D7]/30
            bg-[#00C6D7]/10 px-4 py-1.5
            text-[#65E5EF] hover:bg-[#00C6D7]/10
          "
        >
          {projects.length} مشاريع
        </Badge>
      </div>

      {/* Projects List */}
      <ul className="divide-y divide-white/[0.07]">
        {projects.map((project) => {
          const isPending = pendingId === project.id;

          return (
            <li
              key={project.id}
              className="
                flex flex-wrap items-center justify-between
                gap-5 px-5 py-5 sm:px-7
                transition-colors duration-300
                hover:bg-white/[0.025]
              "
            >
              {/* Project Information */}
              <div className="min-w-0 flex-1">
                <Link
                  href={`/admin/projects/${project.id}`}
                  className="
                    inline-flex items-center gap-2
                    text-base font-bold text-[#F4F6F7]
                    transition-colors duration-200
                    hover:text-[#65E5EF]
                  "
                >
                  {project.title}

                  <ExternalLink className="h-3.5 w-3.5 opacity-40" />
                </Link>

                <div className="mt-3">
                  {project.isPublished ? (
                    <Badge
                      className="
                        rounded-full border border-[#00C6D7]/30
                        bg-[#00C6D7]/10
                        px-3 py-1 text-xs font-medium
                        text-[#65E5EF]
                        hover:bg-[#00C6D7]/10
                      "
                    >
                      منشور
                    </Badge>
                  ) : (
                    <Badge
                      className="
                        rounded-full border border-white/10
                        bg-white/5
                        px-3 py-1 text-xs font-medium
                        text-[#A4ADB2]
                        hover:bg-white/5
                      "
                    >
                      مسودة
                    </Badge>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3">
                {/* Publish Switch */}
                <div className="flex items-center gap-3">
                  <span className="hidden text-xs text-[#8D989D] sm:block">
                    {project.isPublished ? "ظاهر" : "مخفي"}
                  </span>

                  <Switch
                    checked={project.isPublished}
                    disabled={isPending}
                    onCheckedChange={() => togglePublish(project)}
                    aria-label="نشر العمل"
                    className="
                      data-[state=checked]:bg-[#00C6D7]
                      data-[state=unchecked]:bg-[#454D51]
                      disabled:cursor-not-allowed
                      disabled:opacity-50
                    "
                  />
                </div>

                {/* Delete Dialog */}
                <AlertDialog>
                  <AlertDialogTrigger
                    render={
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={isPending}
                        className="
                          h-9 gap-2 rounded-xl
                          border-red-500/25
                          bg-red-500/5
                          px-3 text-red-400
                          transition-all duration-300
                          hover:border-red-500/50
                          hover:bg-red-500/15
                          hover:text-red-300
                        "
                      />
                    }
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>حذف</span>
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
                      <AlertDialogTitle className="text-lg font-bold text-[#F4F6F7]">
                        حذف "{project.title}"؟
                      </AlertDialogTitle>

                      <AlertDialogDescription className="leading-7 text-[#A4ADB2]">
                        سيتم حذف العمل وكل صوره نهائياً.
                        لا يمكن التراجع عن هذا الإجراء.
                      </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                      <AlertDialogCancel
                        className="
                          rounded-xl border-white/10
                          bg-white/5 text-[#D5DDE0]
                          hover:bg-white/10 hover:text-white
                        "
                      >
                        إلغاء
                      </AlertDialogCancel>

                      <AlertDialogAction
                        disabled={isPending}
                        onClick={() => deleteProject(project)}
                        className="
                          rounded-xl border-0
                          bg-red-600 text-white
                          hover:bg-red-700
                        "
                      >
                        {isPending ? (
                          <>
                            <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                            جارٍ الحذف...
                          </>
                        ) : (
                          "حذف نهائي"
                        )}
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
