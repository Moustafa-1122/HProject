
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { LogoutButton } from "./logout-button";
import { ProjectService } from "@/src/services/projectService";
import { ProjectsTable } from "./projects-table";

import {
  FolderKanban,
  Plus,
  QrCode,
  Sparkles,
  ArrowUpLeft,
  UserRound,
  Home,
  Tags,
} from "lucide-react";

export default async function AdminHome() {
  const projects = await ProjectService.getAllProjects();

  const totalProjects = projects.length;

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#0B0D0F] text-[#F4F6F7]"
    >
      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-48 -top-48 h-[500px] w-[500px] rounded-full bg-[#00C6D7]/[0.06] blur-[130px]" />
        <div className="absolute -bottom-48 -left-48 h-[500px] w-[500px] rounded-full bg-[#00C6D7]/[0.04] blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">

        {/* ================= HEADER ================= */}

        <header className="mb-10 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-center">

          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#00C6D7]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#00C6D7]">
                Management Dashboard
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              إدارة الأعمال
              <span className="mr-3 text-[#00C6D7]">.</span>
            </h1>

            <p className="mt-3 text-sm leading-7 text-white/40">
              إدارة وتنظيم المشاريع والتحكم بمحتوى معرض أعمالك.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">

            <a
              href="/api/admin/qr"
              download="qr-code.png"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-xs font-semibold text-white/70 transition-all duration-300 hover:border-[#00C6D7]/50 hover:text-[#65E5EF]"
            >
              <QrCode className="h-4 w-4 text-[#00C6D7]" />
              تنزيل QR
            </a>

            <Button
              render={<Link href="/" />}
              className="h-11 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-xs font-semibold text-white/70 transition-all duration-300 hover:border-[#00C6D7]/50 hover:bg-white/[0.03] hover:text-[#65E5EF]"
            >
              <Home className="h-4 w-4 text-[#00C6D7]" />
              الصفحة الرئيسية
            </Button>

            <Button
              render={<Link href="/admin/profile" />}
              className="h-11 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-xs font-semibold text-white/70 transition-all duration-300 hover:border-[#00C6D7]/50 hover:bg-white/[0.03] hover:text-[#65E5EF]"
            >
              <UserRound className="h-4 w-4 text-[#00C6D7]" />
              الملف الشخصي
            </Button>

            <Button
              render={<Link href="/admin/categories" />}
              className="h-11 rounded-xl border border-white/10 bg-white/[0.03] px-4 text-xs font-semibold text-white/70 transition-all duration-300 hover:border-[#00C6D7]/50 hover:bg-white/[0.03] hover:text-[#65E5EF]"
            >
              <Tags className="h-4 w-4 text-[#00C6D7]" />
              التصنيفات
            </Button>

            <Button
              render={<Link href="/admin/projects/new" />}
              className="h-11 rounded-xl bg-[#00C6D7] px-5 text-xs font-bold text-[#0B0D0F] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#65E5EF]"
            >
              <Plus className="h-4 w-4" />
              مشروع جديد
            </Button>

            <LogoutButton />

          </div>
        </header>

        {/* ================= WELCOME ================= */}

        <section className="mb-8 overflow-hidden rounded-2xl border border-[#00C6D7]/20 bg-gradient-to-l from-[#00C6D7]/[0.10] via-[#15191C] to-[#15191C] p-6 sm:p-8">

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

            <div>
              <div className="mb-3 flex items-center gap-2 text-[#65E5EF]">
                <Sparkles className="h-4 w-4" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
                  Workspace Overview
                </span>
              </div>

              <h2 className="text-xl font-bold text-white sm:text-2xl">
                مرحباً بك في لوحة التحكم
              </h2>

              <p className="mt-2 text-sm leading-7 text-white/45">
                كل ما تحتاجه لإدارة مشاريعك وتنظيم معرض أعمالك من مكان واحد.
              </p>
            </div>

            <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-[#00C6D7]/20 bg-[#00C6D7]/[0.08] sm:flex">
              <FolderKanban
                className="h-9 w-9 text-[#65E5EF]"
                strokeWidth={1.3}
              />
            </div>

          </div>
        </section>

        {/* ================= STATISTICS ================= */}

        <section className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="rounded-2xl border border-white/[0.08] bg-[#15191C] p-6 transition-all duration-300 hover:border-[#00C6D7]/30">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs font-medium text-white/45">
                  إجمالي المشاريع
                </p>

                <p className="mt-4 text-4xl font-bold tabular-nums text-white">
                  {totalProjects.toString().padStart(2, "0")}
                </p>

                <p className="mt-2 text-[11px] text-white/30">
                  جميع المشاريع المسجلة
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00C6D7]/10">
                <FolderKanban className="h-6 w-6 text-[#65E5EF]" />
              </div>

            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#15191C] p-6 transition-all duration-300 hover:border-[#00C6D7]/30">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-xs font-medium text-white/45">
                  إدارة المعرض
                </p>

                <p className="mt-4 text-xl font-bold text-[#65E5EF]">
                  Portfolio
                </p>

                <p className="mt-2 text-[11px] text-white/30">
                  إدارة محتوى أعمالك
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00C6D7]/10">
                <Sparkles className="h-6 w-6 text-[#65E5EF]" />
              </div>

            </div>
          </div>

        </section>

        {/* ================= PROJECTS TABLE ================= */}

        <section className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#15191C]">

          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] p-6 sm:flex-row sm:items-center">

            <div>
              <div className="flex items-center gap-3">
                <div className="h-7 w-1 rounded-full bg-[#00C6D7]" />

                <h2 className="text-lg font-bold text-white">
                  جميع الأعمال
                </h2>
              </div>

              <p className="mt-2 text-xs text-white/40">
                عرض وإدارة المشاريع الموجودة في المعرض.
              </p>
            </div>

            <span className="w-fit rounded-full border border-[#00C6D7]/20 bg-[#00C6D7]/[0.08] px-4 py-2 text-xs font-semibold text-[#65E5EF]">
              {totalProjects} مشاريع
            </span>

          </div>

          <div className="overflow-x-auto p-3 sm:p-6">
            <ProjectsTable initialProjects={projects} />
          </div>

        </section>

        {/* ================= FOOTER ================= */}

        <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-center sm:flex-row">

          <p className="text-[11px] text-white/30">
            © {new Date().getFullYear()} Portfolio Management System
          </p>

          <Link
            href="/"
            className="group flex items-center gap-2 text-xs text-white/45 transition-colors hover:text-[#65E5EF]"
          >
            مشاهدة الموقع

            <ArrowUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
          </Link>

        </footer>

      </div>
    </main>
  );
}
