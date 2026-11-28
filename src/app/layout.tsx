import type { Metadata } from "next";
import "@fontsource-variable/cairo";
import "./globals.css";
import { cn } from "@/lib/utils";



export const metadata: Metadata = {
  title: "معرض الأعمال",
  description: "أعمالنا في تركيب لوحات العرض للمتاجر والمطاعم",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cn("h-full antialiased", "font-sans")}>
      <body className="min-h-full bg-[#0B0D0F] font-sans text-[#F4F6F7]">{children}</body>
    </html>
  );
}