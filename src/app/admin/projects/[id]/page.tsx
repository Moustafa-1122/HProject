
import { notFound } from "next/navigation";
import Link from "next/link";

import { ProjectForm } from "../project-form";
import { ImageManager } from "../image-manager";
import { ProjectService } from "@/src/services/projectService";
import NotFoundException from "@/src/exceptions/NotFoundException";
import { CategoryService } from "@/src/services/categoryService";

import { ArrowRight, FileEdit, Images, FolderKanban } from "lucide-react";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let project;

  try {
    project = await ProjectService.getProjectById(id);
  } catch (error) {
    if (error instanceof NotFoundException) notFound();
    throw error;
  }

  const categories = await CategoryService.getPublicCategories();

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#0B0D0F] px-4 py-8 text-[#F4F6F7] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-3xl space-y-8">

        {/* Page Header */}
        <div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-[#00C6D7]">
              <FolderKanban className="h-4 w-4" />
              <span>إدارة المعرض</span>
            </div>

            <Link
              href="/admin"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-[#00C6D7]/30 bg-[#00C6D7]/[0.06] px-3 text-xs font-semibold text-[#65E5EF] transition-colors hover:border-[#00C6D7]/50 hover:bg-[#00C6D7]/[0.12] hover:text-[#F4F6F7] sm:px-4 sm:text-sm"
            >
              <ArrowRight className="h-4 w-4" />
              لوحة الإدارة
            </Link>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="border-r-4 border-[#00C6D7] pr-3 text-2xl font-extrabold sm:text-3xl">
                تعديل العمل
              </h1>

              <p className="mt-3 text-sm leading-6 text-[#A4ADB2]">
                يمكنك تعديل معلومات العمل وإدارة الصور الخاصة به.
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00C6D7]/20 bg-[#00C6D7]/10">
              <FileEdit className="h-6 w-6 text-[#65E5EF]" />
            </div>
          </div>
        </div>

        {/* Project Information */}
        <section className="overflow-hidden rounded-2xl border border-[#00C6D7]/20 bg-[#15191C] shadow-xl shadow-black/20">
          <div className="border-b border-white/[0.07] px-5 py-5 sm:px-7">
            <div className="flex items-center gap-3">
              <FileEdit className="h-5 w-5 text-[#00C6D7]" />

              <div>
                <h2 className="font-bold text-[#F4F6F7]">
                  معلومات العمل
                </h2>

                <p className="mt-1 text-sm text-[#A4ADB2]">
                  تعديل العنوان والوصف والتصنيف وحالة النشر.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <ProjectForm
              categories={categories}
              project={project}
            />
          </div>
        </section>

        {/* Image Management */}
        <section className="overflow-hidden rounded-2xl border border-[#00C6D7]/20 bg-[#15191C] shadow-xl shadow-black/20">
          <div className="border-b border-white/[0.07] px-5 py-5 sm:px-7">
            <div className="flex items-center gap-3">
              <Images className="h-5 w-5 text-[#00C6D7]" />

              <div>
                <h2 className="font-bold text-[#F4F6F7]">
                  إدارة الصور
                </h2>

                <p className="mt-1 text-sm text-[#A4ADB2]">
                  إضافة الصور الموجودة في معرض هذا العمل وإدارتها.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <ImageManager
              projectId={project.id}
              initialImages={project.images}
            />
          </div>
        </section>

        <p className="pb-4 text-center text-xs text-[#77828A]">
          تأكد من حفظ التعديلات قبل مغادرة الصفحة.
        </p>

      </div>
    </main>
  );
}
