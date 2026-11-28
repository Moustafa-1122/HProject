import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "لوحة التحكم",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-wall text-ink">
      {children}
      <Toaster richColors position="top-center" dir="rtl" />
    </div>
  );
}