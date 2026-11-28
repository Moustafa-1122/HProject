import Link from "next/link";
import { FolderKanban, Tags, UserRound } from "lucide-react";

export function AdminNav({
  current,
}: {
  current: "projects" | "categories" | "profile";
}) {
  const tabs = [
    {
      key: "projects",
      href: "/admin",
      label: "الأعمال",
      icon: FolderKanban,
    },
    {
      key: "categories",
      href: "/admin/categories",
      label: "التصنيفات",
      icon: Tags,
    },
    {
      key: "profile",
      href: "/admin/profile",
      label: "الملف الشخصي",
      icon: UserRound,
    },
  ] as const;

  return (
    <nav
      dir="rtl"
      className="flex flex-wrap items-center gap-2 border-b border-[#00C6D7]/20 pb-4"
    >
      {tabs.map((tab) => {
        const isActive = tab.key === current;
        const Icon = tab.icon;

        return (
          <Link
            key={tab.key}
            href={tab.href}
            className={`
              group inline-flex items-center gap-2 rounded-xl
              border px-4 py-2.5 text-sm font-semibold
              transition-all duration-300
              ${
                isActive
                  ? "border-[#00C6D7]/50 bg-[#00C6D7]/10 text-[#65E5EF] shadow-[0_0_18px_rgba(0,198,215,0.08)]"
                  : "border-transparent bg-transparent text-[#A4ADB2] hover:border-[#00C6D7]/20 hover:bg-[#15191C] hover:text-[#F4F6F7]"
              }
            `}
          >
            <Icon
              size={17}
              className={`transition-colors duration-300 ${
                isActive
                  ? "text-[#65E5EF]"
                  : "text-[#A4ADB2] group-hover:text-[#00C6D7]"
              }`}
            />

            <span>{tab.label}</span>

            {isActive && (
              <span className="h-1.5 w-1.5 rounded-full bg-[#00C6D7]" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}