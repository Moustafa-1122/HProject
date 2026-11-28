
import { CategoryService } from "@/src/services/categoryService";
import { AdminNav } from "../admin-nav";
import { CategoriesManager } from "./categories-manager";
import { FolderKanban, Tags } from "lucide-react";

export default async function CategoriesPage() {
  const categories = await CategoryService.getPublicCategories();

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#0B0D0F] px-4 py-8 text-[#F4F6F7] sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-3xl space-y-8">

        {/* Page Header */}
        <div>
          <div className="mb-3 flex items-center gap-2 text-sm text-[#00C6D7]">
            <FolderKanban className="h-4 w-4" />
            <span>إدارة المعرض</span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="border-r-4 border-[#00C6D7] pr-3 text-2xl font-extrabold sm:text-3xl">
                التصنيفات
              </h1>

              <p className="mt-3 text-sm leading-6 text-[#A4ADB2]">
                إدارة وتنظيم تصنيفات الأعمال داخل المعرض.
              </p>
            </div>

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00C6D7]/20 bg-[#00C6D7]/10">
              <Tags className="h-6 w-6 text-[#65E5EF]" />
            </div>
          </div>
        </div>

        {/* Admin Navigation */}
        <section className="overflow-hidden rounded-2xl border border-[#00C6D7]/20 bg-[#15191C] shadow-xl shadow-black/20">
          <div className="border-b border-white/[0.07] px-5 py-4 sm:px-7">
            <h2 className="font-bold text-[#F4F6F7]">
              لوحة الإدارة
            </h2>

            <p className="mt-1 text-sm text-[#A4ADB2]">
              التنقل بين أقسام إدارة المعرض.
            </p>
          </div>

          <div className="p-4 sm:p-5">
            <AdminNav current="categories" />
          </div>
        </section>

        {/* Categories Manager */}
        <section className="overflow-hidden rounded-2xl border border-[#00C6D7]/20 bg-[#15191C] shadow-xl shadow-black/20">
          <div className="border-b border-white/[0.07] px-5 py-5 sm:px-7">
            <div className="flex items-center gap-3">
              <Tags className="h-5 w-5 text-[#00C6D7]" />

              <div>
                <h2 className="font-bold text-[#F4F6F7]">
                  إدارة التصنيفات
                </h2>

                <p className="mt-1 text-sm text-[#A4ADB2]">
                  إضافة التصنيفات وتعديلها وتنظيمها.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <CategoriesManager initialCategories={categories} />
          </div>
        </section>

        <p className="pb-4 text-center text-xs text-[#77828A]">
          حافظ على تنظيم تصنيفات أعمالك لتسهيل تصفح المعرض.
        </p>

      </div>
    </main>
  );
}
