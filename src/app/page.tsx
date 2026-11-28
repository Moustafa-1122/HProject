
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";

import { CategoryService } from "../services/categoryService";
import { ProjectService } from "../services/projectService";
import { loadPublicProfile } from "../lib/public-profile";

type SearchParams = Promise<{
  category?: string | string[];
}>;

export default function HomePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <Home searchParams={searchParams} />
    </Suspense>
  );
}

async function Home({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  const category =
    typeof params.category === "string" && params.category.trim()
      ? params.category.trim()
      : undefined;

  const [profile, categories, projects] = await Promise.all([
    loadPublicProfile(),
    CategoryService.getPublicCategories(),
    ProjectService.getPublishedProjects({
      category,
      page: 1,
    }),
  ]);

  const name = profile?.businessName ?? "معرض الأعمال";
  const whatsapp = profile?.whatsapp?.replace(/\D/g, "");
  const phone = profile?.phone?.replace(/[^\d+]/g, "");

  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-hidden bg-[#0B0D0F] text-[#F4F6F7]"
    >
      {/* ================= HEADER ================= */}

      <header className="relative isolate overflow-hidden border-b border-white/[0.07]">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-48 h-[550px] w-[550px] rounded-full bg-[#00C6D7]/[0.09] blur-[130px]" />
          <div className="absolute -bottom-60 -left-40 h-[450px] w-[450px] rounded-full bg-[#00C6D7]/[0.06] blur-[120px]" />

          <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:80px_80px]" />
        </div>

        {/* Navigation */}
        <nav className="relative mx-auto flex max-w-[1440px] items-center justify-between px-5 py-6 sm:px-10 lg:px-16">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="الصفحة الرئيسية"
          >
            {profile?.logoUrl ? (
              <Image
                src={profile.logoUrl}
                alt={`${name} logo`}
                width={65}
                height={65}
                className="h-[65px] w-[65px] rounded-full border border-[#00C6D7]/30 object-cover"
              />
            ) : (
              <div className="flex h-[65px] w-[65px] items-center justify-center rounded-full border border-[#00C6D7]/40 bg-[#00C6D7]/10 text-lg font-bold text-[#65E5EF]">
                {name.charAt(0)}
              </div>
            )}

            <div>
              <span className="block text-sm font-bold tracking-wide text-white">
                {name}
              </span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.3em] text-[#00C6D7]">
                Official Portfolio
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            <a
              href="#home"
              className="text-sm text-white/60 transition-colors hover:text-[#65E5EF]"
            >
              الرئيسية
            </a>
            <a
              href="#projects"
              className="text-sm text-white/60 transition-colors hover:text-[#65E5EF]"
            >
              أعمالنا
            </a>
            <a
              href="#contact"
              className="text-sm text-white/60 transition-colors hover:text-[#65E5EF]"
            >
              تواصل معنا
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/admin/login"
              aria-label="دخول الإدارة"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-3 text-xs font-semibold text-white/70 transition-all duration-300 hover:border-[#00C6D7]/50 hover:text-[#65E5EF] sm:px-4"
            >
              <LockKeyhole className="h-4 w-4 text-[#00C6D7]" />
              <span className="hidden sm:inline">دخول الإدارة</span>
            </Link>

            <a
              href="#projects"
              className="rounded-full border border-[#00C6D7]/50 px-4 py-2.5 text-xs font-semibold text-[#65E5EF] transition-all duration-300 hover:bg-[#00C6D7] hover:text-[#0B0D0F] sm:px-5"
            >
              اكتشف أعمالنا
            </a>
          </div>
        </nav>

        {/* Hero */}
        <section
          id="home"
          className="relative mx-auto grid min-h-[520px] max-w-[1440px] items-center gap-12 px-5 pb-24 pt-20 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-16 lg:pb-32 lg:pt-28"
        >
          <div className="hero-content relative z-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#00C6D7]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#65E5EF]">
                Welcome to our world
              </span>
            </div>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.35] tracking-tight text-white sm:text-6xl lg:text-[76px] lg:leading-[1.2]">
              {name}
              <span className="mt-2 block text-[#65E5EF]">
                حيث تتحول الأفكار إلى واقع.
              </span>
            </h1>

            {profile?.bio && (
              <p className="mt-8 max-w-2xl text-base leading-9 text-white/55 sm:text-lg">
                {profile.bio}
              </p>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-[#00C6D7] px-8 py-4 text-sm font-bold text-[#0B0D0F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#65E5EF] hover:shadow-[0_10px_40px_rgba(0,198,215,0.2)]"
              >
                استكشف أعمالنا
                <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">
                  ←
                </span>
              </a>

              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#00C6D7] hover:text-[#65E5EF]"
                >
                  تواصل معنا
                  <span>↗</span>
                </a>
              )}
            </div>

            <div className="mt-16 flex items-center gap-8 border-t border-white/10 pt-7">
              <div>
                <p className="text-2xl font-bold text-white">
                  {String(projects.length).padStart(2, "0")}
                </p>
                <p className="mt-1 text-xs text-white/40">
                  أعمال معروضة
                </p>
              </div>

              <div className="h-10 w-px bg-white/10" />

              <div>
                <p className="text-sm font-semibold text-[#65E5EF]">
                  Premium Quality
                </p>
                <p className="mt-1 text-xs text-white/40">
                  تفاصيل تصنع الفرق
                </p>
              </div>
            </div>
          </div>

          {/* Decorative hero visual */}
          <div className="hero-visual relative hidden min-h-[430px] items-center justify-center lg:flex">
            <div className="absolute h-[360px] w-[360px] rounded-full border border-[#00C6D7]/15" />
            <div className="absolute h-[290px] w-[290px] rounded-full border border-[#00C6D7]/20" />

            <div className="relative flex h-[250px] w-[250px] items-center justify-center rounded-full border border-[#00C6D7]/30 bg-gradient-to-br from-[#00C6D7]/20 to-transparent shadow-[0_0_100px_rgba(0,198,215,0.12)]">
              <div className="flex h-[190px] w-[190px] items-center justify-center rounded-full border border-[#00C6D7]/20">
                <span className="text-8xl font-light text-[#65E5EF]">
                  {name.charAt(0)}
                </span>
              </div>
            </div>

            <span className="absolute right-4 top-16 text-[10px] uppercase tracking-[0.4em] text-[#00C6D7]/60">
              EST. EXCELLENCE
            </span>

            <span className="absolute bottom-14 left-0 text-[10px] uppercase tracking-[0.4em] text-white/30">
              CREATIVITY / QUALITY
            </span>

            <div className="absolute right-20 top-24 h-2 w-2 rounded-full bg-[#65E5EF] shadow-[0_0_20px_#65E5EF]" />
            <div className="absolute bottom-28 left-20 h-1.5 w-1.5 rounded-full bg-[#65E5EF]" />
          </div>
        </section>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-l from-transparent via-[#00C6D7]/50 to-transparent" />
      </header>

      {/* ================= PROJECTS ================= */}

      <section
        id="projects"
        className="relative mx-auto max-w-[1440px] px-5 py-24 sm:px-10 lg:px-16 lg:py-32"
      >
        {/* Section heading */}
        <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#00C6D7]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#00C6D7]">
                Selected Portfolio
              </span>
            </div>

            <h2 className="text-4xl font-bold text-white sm:text-5xl">
              أعمالنا
              <span className="mr-3 text-[#00C6D7]">المميزة.</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-8 text-white/45">
              اكتشف مجموعة من أعمالنا ومشاريعنا التي تعكس شغفنا بالجودة
              والاهتمام بأدق التفاصيل.
            </p>
          </div>

          <div className="text-xs tracking-wider text-white/35">
            EXPLORE OUR COLLECTION
          </div>
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <nav
            aria-label="تصنيفات الأعمال"
            className="mb-12 overflow-x-auto border-y border-white/[0.08] py-5"
          >
            <ul className="flex w-max min-w-full items-center gap-3">
              <li>
                <Chip href="/" active={!category}>
                  الكل
                </Chip>
              </li>

              {categories.map((c) => (
                <li key={c.id}>
                  <Chip
                    href={`/?category=${encodeURIComponent(c.slug)}`}
                    active={category === c.slug}
                  >
                    {c.name}
                  </Chip>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Projects */}
        {projects.length === 0 ? (
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/[0.02] px-5 text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#00C6D7]/30 text-2xl text-[#00C6D7]">
              ✦
            </div>

            <h3 className="text-xl font-semibold text-white">
              {category
                ? "لا توجد أعمال في هذا التصنيف حالياً"
                : "لم تتم إضافة أعمال بعد"}
            </h3>

            <p className="mt-3 text-sm text-white/40">
              سيتم عرض الأعمال هنا عند توفرها.
            </p>

            {category && (
              <Link
                href="/"
                className="mt-7 rounded-full border border-[#00C6D7]/40 px-6 py-3 text-sm text-[#65E5EF] transition-colors hover:bg-[#00C6D7] hover:text-black"
              >
                عرض جميع الأعمال
              </Link>
            )}
          </div>
        ) : (
          <ul className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
            {projects.map((p, index) => {
              const layout =
                index % 4 === 0
                  ? "col-span-12 lg:col-span-7"
                  : index % 4 === 1
                    ? "col-span-12 lg:col-span-5"
                    : index % 4 === 2
                      ? "col-span-12 lg:col-span-5"
                      : "col-span-12 lg:col-span-7";

              const imageHeight =
                index % 4 === 0
                  ? "aspect-[4/3] lg:aspect-[1.2/1]"
                  : index % 4 === 1
                    ? "aspect-[4/3] lg:aspect-[0.95/1]"
                    : index % 4 === 2
                      ? "aspect-[4/3] lg:aspect-[0.95/1]"
                      : "aspect-[4/3] lg:aspect-[1.2/1]";

              return (
                <li
                  key={p.slug}
                  className={`scroll-reveal group ${layout}`}
                >
                  <Link
                    href={`/projects/${p.slug}`}
                    className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65E5EF]"
                  >
                    <div
                      className={`relative isolate overflow-hidden rounded-xl border border-white/[0.08] bg-[#1C1C1C] ${imageHeight}`}
                    >
                      {p.coverUrl ? (
                        <Image
                          src={p.coverUrl}
                          alt={p.title}
                          fill
                          sizes="(min-width: 1024px) 58vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-sm text-white/30">
                          لا توجد صورة
                        </div>
                      )}

                      {/* Image overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                      {/* Gold frame */}
                      <div className="pointer-events-none absolute inset-4 rounded-lg border border-white/0 transition-all duration-500 group-hover:border-[#65E5EF]/50 sm:inset-6" />

                      {/* Project number */}
                      <span className="absolute left-6 top-6 text-xs font-medium tracking-[0.2em] text-white/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* View project */}
                      <span className="absolute right-6 top-6 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        ↗
                      </span>

                      {/* Project information */}
                      <div className="absolute bottom-0 right-0 left-0 p-6 sm:p-8">
                        {p.category && (
                          <span className="mb-3 inline-block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#65E5EF]">
                            {p.category.name}
                          </span>
                        )}

                        <div className="flex items-end justify-between gap-4">
                          <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#65E5EF] sm:text-2xl">
                            {p.title}
                          </h3>

                          <span className="shrink-0 text-xl text-[#65E5EF] transition-transform duration-300 group-hover:-translate-x-2">
                            ←
                          </span>
                        </div>

                        <div className="mt-4 h-px w-0 bg-[#65E5EF] transition-all duration-700 group-hover:w-full" />
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* ================= CONTACT CTA ================= */}

      {(whatsapp || phone) && (
        <section
          id="contact"
          className="relative mx-5 mb-24 overflow-hidden rounded-3xl border border-[#00C6D7]/20 bg-[#15191C] px-6 py-16 sm:mx-10 sm:px-12 lg:mx-16 lg:px-20 lg:py-20"
        >
          <div className="pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full bg-[#00C6D7]/10 blur-[100px]" />

          <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#00C6D7]">
                Let's Work Together
              </span>

              <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-relaxed text-white sm:text-5xl">
                لديك مشروع في ذهنك؟
                <span className="block text-[#65E5EF]">
                  دعنا نتحدث عنه.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-8 text-white/45">
                نحن هنا للإجابة عن استفساراتك ومساعدتك في الوصول إلى ما تبحث
                عنه.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#00C6D7] px-7 py-4 text-sm font-bold text-[#0B0D0F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#65E5EF]"
                >
                  تواصل عبر واتساب ↗
                </a>
              )}

              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#00C6D7] hover:text-[#65E5EF]"
                >
                  اتصل بنا
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ================= FOOTER ================= */}

      <footer className="border-t border-white/[0.08] px-5 py-10 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-right">
          <div>
            <p className="text-sm font-bold text-white">{name}</p>
            <p className="mt-2 text-xs text-white/35">
            تصميم وانشاء المهندس مصطفى مريم للتواصل:71898929
            </p>
          </div>

          <p className="text-[11px] text-white/30">
            © {new Date().getFullYear()} {name}. جميع الحقوق محفوظة.
          </p>

          <a
            href="#home"
            className="text-xs text-[#00C6D7] transition-colors hover:text-[#65E5EF]"
          >
            العودة للأعلى ↑
          </a>
        </div>
      </footer>
    </main>
  );
}

/* ================= CATEGORY CHIP ================= */

function Chip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`inline-flex items-center rounded-full border px-6 py-3 text-xs font-semibold transition-all duration-300 ${
        active
          ? "border-[#00C6D7] bg-[#00C6D7] text-[#0B0D0F] shadow-[0_4px_20px_rgba(0,198,215,0.12)]"
          : "border-white/10 bg-white/[0.025] text-white/55 hover:border-[#00C6D7]/50 hover:bg-[#00C6D7]/10 hover:text-[#65E5EF]"
      }`}
    >
      {children}
    </Link>
  );
}

/* ================= LOADING SKELETON ================= */

function HomeSkeleton() {
  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#0B0D0F] text-[#F4F6F7]"
    >
      <div className="border-b border-white/10 px-5 py-6 sm:px-10">
        <div className="mx-auto flex max-w-[1440px] justify-between">
          <div className="h-11 w-44 animate-pulse rounded-full bg-white/10" />
          <div className="h-10 w-32 animate-pulse rounded-full bg-white/10" />
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 lg:px-16">
        <div className="h-5 w-36 animate-pulse rounded bg-[#00C6D7]/20" />
        <div className="mt-8 h-16 max-w-2xl animate-pulse rounded-lg bg-white/10" />
        <div className="mt-5 h-5 max-w-lg animate-pulse rounded bg-white/[0.06]" />
        <div className="mt-5 h-5 max-w-md animate-pulse rounded bg-white/[0.06]" />

        <div className="mt-20 grid grid-cols-12 gap-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className={`col-span-12 h-[300px] animate-pulse rounded-xl bg-white/[0.06] lg:col-span-${i % 2 === 0 ? "7" : "5"}`}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
