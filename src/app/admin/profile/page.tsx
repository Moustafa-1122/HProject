
import Link from "next/link";
import { loadPublicProfile } from "@/src/lib/public-profile";
import { AdminNav } from "../admin-nav";
import { ProfileForm } from "./profile-form";
import { ArrowRight, UserRound, Settings2, Images } from "lucide-react";
import { LogoUploader } from "./logo-uploader";

export default async function ProfilePage() {
  const profile = await loadPublicProfile();

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#0B0D0F] px-4 py-8 text-[#F4F6F7] sm:px-6"
    >
      <div className="mx-auto max-w-3xl space-y-7">

        {/* Page Header */}
        <header className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#00C6D7]">
            <span className="h-px w-8 bg-[#00C6D7]" />
            MANAGEMENT DASHBOARD
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#00C6D7]/25 bg-[#00C6D7]/10">
                <UserRound size={23} className="text-[#65E5EF]" />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-[#F4F6F7] sm:text-3xl">
                  الملف الشخصي
                </h1>
                <p className="mt-1 text-sm text-[#A4ADB2]">
                  إدارة معلومات المعرض وبيانات التواصل
                </p>
              </div>
            </div>

            <Link
              href="/admin"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#00C6D7]/25 px-4 text-sm font-semibold text-[#65E5EF] transition-colors hover:border-[#00C6D7]/50 hover:bg-[#00C6D7]/10"
            >

            
              <ArrowRight size={17} />
              العودة للوحة الإدارة
            </Link>
          </div>
        </header>

        {/* Navigation */}
        <section className="rounded-2xl border border-[#00C6D7]/20 bg-[#15191C] p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <Settings2 size={17} className="text-[#00C6D7]" />
            <h2 className="text-sm font-semibold text-[#D7E0E2]">
              لوحة الإدارة
            </h2>
          </div>

          <AdminNav current="profile" />
        </section>

        {/* Logo */}
        <section className="overflow-hidden rounded-2xl border border-[#00C6D7]/20 bg-[#15191C]">
          <div className="border-b border-[#00C6D7]/15 px-5 py-5 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00C6D7]/20 bg-[#00C6D7]/10">
                <Images size={19} className="text-[#65E5EF]" />
              </div>

              <div>
                <h2 className="font-bold text-[#F4F6F7]">
                  شعار المعرض
                </h2>
                <p className="mt-1 text-xs text-[#A4ADB2]">
                  أضف أو حدّث الشعار الظاهر في الموقع.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <LogoUploader currentLogoUrl={profile?.logoUrl ?? null} />
          </div>
        </section>

        {/* Profile Form */}
        <section className="overflow-hidden rounded-2xl border border-[#00C6D7]/20 bg-[#15191C]">
          <div className="border-b border-[#00C6D7]/15 px-5 py-5 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00C6D7]/20 bg-[#00C6D7]/10">
                <UserRound size={19} className="text-[#65E5EF]" />
              </div>

              <div>
                <h2 className="font-bold text-[#F4F6F7]">
                  معلومات المعرض
                </h2>
                <p className="mt-1 text-xs text-[#A4ADB2]">
                  حدّث المعلومات التي تظهر للزوار في الموقع
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <ProfileForm profile={profile} />
          </div>
        </section>

        <footer className="pb-4 text-center text-xs text-[#77828A]">
          إدارة المعرض · Profile Settings
        </footer>
      </div>
    </main>
  );
}
