
import { CategoryService } from "@/src/services/categoryService";
import { ProjectForm } from "../project-form";
import { Plus, FolderPlus } from "lucide-react";

export default async function NewProjectPage() {
  const categories = await CategoryService.getPublicCategories();

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#0B0D0F] px-4 py-8 text-[#F4F6F7] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-3xl">

        {/* Page Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-sm text-[#00C6D7]">
            <FolderPlus className="h-4 w-4" />
            <span>إدارة المعرض</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="border-r-4 border-[#00C6D7] pr-3 text-2xl font-extrabold sm:text-3xl">
                إضافة عمل جديد
              </h1>

              <p className="mt-3 text-sm leading-6 text-[#A4ADB2]">
                أضف تفاصيل العمل واحفظه أولاً، ثم يمكنك إضافة الصور.
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00C6D7]/20 bg-[#00C6D7]/10">
              <Plus className="h-6 w-6 text-[#65E5EF]" />
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="overflow-hidden rounded-2xl border border-[#00C6D7]/20 bg-[#15191C] shadow-xl shadow-black/20">

          <div className="border-b border-white/[0.07] px-5 py-5 sm:px-7">
            <h2 className="font-bold text-[#F4F6F7]">
              معلومات العمل
            </h2>

            <p className="mt-1 text-sm text-[#A4ADB2]">
              أدخل المعلومات المطلوبة لإنشاء عمل جديد في المعرض.
            </p>
          </div>

          <div className="p-5 sm:p-7">
            <ProjectForm categories={categories} />
          </div>

        </div>

        <p className="mt-5 text-center text-xs text-[#77828A]">
          تأكد من مراجعة المعلومات قبل حفظ العمل.
        </p>

      </div>
    </main>
  );
}
