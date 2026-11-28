
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(event.currentTarget);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });

      if (res.ok) {
        router.replace("/admin");
        router.refresh();
        return;
      }

      if (res.status === 401) {
        setError("البريد الإلكتروني أو كلمة السر غير صحيحة.");
      } else if (res.status === 429) {
        setError("محاولات كثيرة. انتظر قليلاً ثم أعد المحاولة.");
      } else if (res.status === 400) {
        setError("تحقق من البريد الإلكتروني وكلمة السر.");
      } else {
        setError("تعذّر تسجيل الدخول. حاول مرة أخرى.");
      }
    } catch {
      setError("تعذّر الاتصال بالخادم. تحقق من الإنترنت وأعد المحاولة.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0B0D0F] px-5 py-12 text-[#F4F6F7]"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#00C6D7]/10 blur-[140px]" />

        <div className="absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-[#00C6D7]/[0.07] blur-[140px]" />

        <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:80px_80px]" />
      </div>

      {/* Back to home */}
      <a
        href="/"
        className="absolute right-6 top-7 z-10 flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-[#65E5EF] sm:right-10"
      >
        <span>←</span>
        العودة إلى الرئيسية
      </a>

      {/* Login container */}
      <div className="login-card relative z-10 w-full max-w-[440px]">
        {/* Logo */}
        <div className="mb-9 text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00C6D7]/40 bg-[#00C6D7]/10 shadow-[0_0_45px_rgba(0,198,215,0.10)]">
            <LockKeyhole
              className="h-7 w-7 text-[#65E5EF]"
              strokeWidth={1.5}
            />
          </div>

          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.4em] text-[#00C6D7]">
            Private Access
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            مرحباً بعودتك
          </h1>

          <p className="mt-4 text-sm leading-7 text-white/45">
            سجّل الدخول للوصول إلى لوحة التحكم وإدارة معرض أعمالك.
          </p>
        </div>

        {/* Login card */}
        <div className="rounded-3xl border border-white/[0.10] bg-[#15191C]/90 p-6 shadow-[0_25px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-9">
          <div className="mb-8 flex items-center gap-3">
            <div className="h-8 w-1 rounded-full bg-[#00C6D7]" />

            <div>
              <h2 className="text-base font-bold text-white">
                تسجيل الدخول
              </h2>

              <p className="mt-1 text-xs text-white/40">
                أدخل بيانات حسابك للمتابعة
              </p>
            </div>
          </div>

          <form onSubmit={onSubmit} className="space-y-6">
            {/* Email */}
            <div className="space-y-3">
              <Label
                htmlFor="email"
                className="text-xs font-semibold text-white/75"
              >
                البريد الإلكتروني
              </Label>

              <div className="relative">
                <Mail
                  className="absolute right-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#00C6D7]/70"
                  strokeWidth={1.7}
                />

                <Input
                  id="email"
                  name="email"
                  type="email"
                  dir="ltr"
                  autoComplete="username"
                  placeholder="name@example.com"
                  required
                  disabled={loading}
                  className="h-12 rounded-xl border-white/10 bg-white/[0.035] pr-12 text-left text-sm text-white placeholder:text-white/25 focus-visible:border-[#00C6D7] focus-visible:ring-[#00C6D7]/20"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-3">
              <Label
                htmlFor="password"
                className="text-xs font-semibold text-white/75"
              >
                كلمة السر
              </Label>

              <div className="relative">
                <LockKeyhole
                  className="absolute right-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#00C6D7]/70"
                  strokeWidth={1.7}
                />

                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  dir="ltr"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  required
                  disabled={loading}
                  className="h-12 rounded-xl border-white/10 bg-white/[0.035] px-12 text-left text-sm text-white placeholder:text-white/25 focus-visible:border-[#00C6D7] focus-visible:ring-[#00C6D7]/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "إخفاء كلمة السر" : "إظهار كلمة السر"}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35 transition-colors hover:text-[#65E5EF]"
                >
                  {showPassword ? (
                    <EyeOff className="h-[18px] w-[18px]" />
                  ) : (
                    <Eye className="h-[18px] w-[18px]" />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/20 bg-red-500/[0.08] px-4 py-3 text-sm leading-6 text-red-300"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <Button
              type="submit"
              disabled={loading}
              className="group h-12 w-full rounded-xl bg-[#00C6D7] text-sm font-bold text-[#0B0D0F] shadow-[0_5px_25px_rgba(0,198,215,0.10)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#65E5EF] hover:shadow-[0_8px_30px_rgba(0,198,215,0.2)] disabled:translate-y-0 disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-3">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/25 border-t-black" />
                  جارٍ تسجيل الدخول...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  تسجيل الدخول
                  <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">
                    ←
                  </span>
                </span>
              )}
            </Button>
          </form>

          {/* Security note */}
          <div className="mt-8 flex items-center justify-center gap-2 border-t border-white/[0.07] pt-6">
            <ShieldCheck className="h-4 w-4 text-[#00C6D7]/70" />

            <p className="text-[11px] text-white/35">
              اتصال آمن ومحمي لإدارة حسابك
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-[11px] text-white/25">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </main>
  );
}
