
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpLeft,
  MessageCircle,
  Images,
  Sparkles,
} from "lucide-react";

import { ProjectService } from "../../../services/projectService";
import NotFoundException from "../../../exceptions/NotFoundException";
import { loadPublicProfile } from "../../../lib/public-profile";

type Params = Promise<{ slug: string }>;

export default function ProjectPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <Project params={params} />
    </Suspense>
  );
}

async function loadProject(slug: string) {
  try {
    return await ProjectService.getPublishedProjectBySlug(slug);
  } catch (error) {
    if (error instanceof NotFoundException) notFound();
    throw error;
  }
}

async function Project({ params }: { params: Params }) {
  const { slug } = await params;

  const [project, profile] = await Promise.all([
    loadProject(slug),
    loadPublicProfile(),
  ]);

  const name = profile?.businessName ?? "معرض الأعمال";
  const whatsapp = profile?.whatsapp?.replace(/\D/g, "");
  const message = `مرحباً، شاهدت عمل «${project.title}» وأريد الاستفسار عن لوحة مشابهة.`;

  const images = project.images.filter(
    (img): img is (typeof project.images)[number] & { url: string } =>
      typeof img.url === "string",
  );

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#0B0D0F] pb-28 text-[#F4F6F7]"
    >
      {/* Navigation */}
      <header className="sticky top-0 z-20 border-b border-[#00C6D7]/15 bg-[#0B0D0F]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3 font-bold tracking-wide text-[#65E5EF] transition-colors hover:text-[#F4F6F7]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00C6D7]/30 bg-[#00C6D7]/10">
              <Sparkles size={18} />
            </span>
            <span>{name}</span>
          </Link>

          <Link
            href="/"
            className="group flex items-center gap-2 text-sm text-[#A4ADB2] transition-colors hover:text-[#65E5EF]"
          >
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
            كل الأعمال
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-16">
        {/* Project Header */}
        <section className="mb-10 sm:mb-14">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#00C6D7]" />

            <span className="text-xs font-semibold tracking-[0.2em] text-[#00C6D7]">
              PROJECT DETAILS
            </span>
          </div>

          {project.category && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#00C6D7]/25 bg-[#00C6D7]/[0.07] px-4 py-1.5 text-sm text-[#65E5EF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00C6D7]" />
              {project.category.name}
            </div>
          )}

          <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-[#F4F6F7] sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>

          {project.description && (
            <p className="mt-6 max-w-3xl whitespace-pre-line text-base leading-8 text-[#A4ADB2] sm:text-lg sm:leading-9">
              {project.description}
            </p>
          )}

          <div className="mt-8 flex items-center gap-3">
            <span className="h-px w-12 bg-[#00C6D7]/50" />
            <span className="text-xs text-[#A4ADB2]">
              {images.length} {images.length === 1 ? "صورة" : "صور"}
            </span>
          </div>
        </section>

        {/* Images Gallery */}
        <section>
          {images.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#00C6D7]/15 bg-[#15191C] px-6 py-20 text-center">
              <Images size={35} className="mb-4 text-[#00C6D7]" />
              <p className="font-semibold text-[#F4F6F7]">
                لا توجد صور لهذا العمل بعد.
              </p>
              <p className="mt-2 text-sm text-[#A4ADB2]">
                سيتم عرض الصور هنا عند إضافتها.
              </p>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
              {images.map((img, i) => (
                <li
                  key={img.url}
                  className={`group ${
                    i === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden rounded-2xl border border-[#00C6D7]/15 bg-[#15191C] ${
                      i === 0
                        ? "aspect-[4/3] sm:aspect-[16/9]"
                        : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={`${project.title}، صورة ${i + 1}`}
                      fill
                      priority={i === 0}
                      sizes={
                        i === 0
                          ? "(min-width: 1024px) 1152px, 100vw"
                          : "(min-width: 640px) 50vw, 100vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                    <span className="absolute bottom-4 right-4 rounded-lg border border-white/15 bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(images.length).padStart(2, "0")}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Back to Gallery */}
        <div className="mt-14 flex justify-center border-t border-[#00C6D7]/15 pt-8">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 rounded-full border border-[#00C6D7]/30 px-6 py-3 text-sm font-semibold text-[#65E5EF] transition-all duration-300 hover:bg-[#00C6D7]/10"
          >
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
            العودة إلى معرض الأعمال
          </Link>
        </div>
      </article>

      {/* WhatsApp Contact Bar */}
      {whatsapp && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#00C6D7]/20 bg-[#15191C]/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <div className="hidden items-center gap-3 sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#00C6D7]/20 bg-[#00C6D7]/10">
                <MessageCircle size={19} className="text-[#65E5EF]" />
              </div>

              <div>
                <p className="text-sm font-semibold text-[#F4F6F7]">
                  أعجبك هذا العمل؟
                </p>
                <p className="mt-0.5 text-xs text-[#A4ADB2]">
                  تواصل معنا لتنفيذ عمل مشابه
                </p>
              </div>
            </div>

            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00C6D7] px-6 py-3 font-bold text-[#0B0D0F] transition-all duration-300 hover:bg-[#65E5EF] sm:w-auto"
            >
              <MessageCircle size={19} />
              راسلنا على واتساب
              <ArrowUpLeft size={16} />
            </a>
          </div>
        </div>
      )}
    </main>
  );
}

function ProjectSkeleton() {
  return (
    <main dir="rtl" className="min-h-screen bg-[#0B0D0F]">
      <div className="h-[73px] border-b border-[#00C6D7]/15 bg-[#0B0D0F]" />

      <div className="mx-auto max-w-6xl space-y-6 px-5 pt-12 sm:px-8">
        <div className="h-4 w-28 animate-pulse rounded bg-[#00C6D7]/20" />
        <div className="h-12 w-2/3 animate-pulse rounded-lg bg-[#25221E]" />
        <div className="h-5 w-1/2 animate-pulse rounded bg-[#25221E]" />
        <div className="mt-10 aspect-[4/3] animate-pulse rounded-2xl bg-[#15191C] sm:aspect-[16/9]" />
      </div>
    </main>
  );
}
