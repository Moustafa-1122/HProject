
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LogOut, Loader2 } from "lucide-react";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    try {
      setLoading(true);

      await fetch("/api/auth/logout", { method: "POST" });

      router.replace("/admin/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
      setLoading(false);
    }
  }

  return (
    <Button
      variant="outline"
      onClick={logout}
      disabled={loading}
      className="
        h-11 gap-2 rounded-xl
        border-red-500/20
        bg-red-500/[0.04]
        px-4
        text-xs font-semibold
        text-red-400
        transition-all duration-300
        hover:border-red-500/40
        hover:bg-red-500/[0.10]
        hover:text-red-300
        disabled:opacity-50
      "
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <LogOut className="h-4 w-4" />
      )}

      {loading ? "جارٍ تسجيل الخروج..." : "تسجيل الخروج"}
    </Button>
  );
}
