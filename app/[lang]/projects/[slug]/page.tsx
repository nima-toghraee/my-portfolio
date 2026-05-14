import { projects } from "@/lib/data";
import { notFound } from "next/navigation";
import { getTranslations, getLocale } from "next-intl/server";
import Image from "next/image";

export function generateStaticParams() {
  const locales = ["en", "fa"];

  return locales.flatMap((lang) =>
    projects.map((project) => ({
      lang,
      slug: project.slug,
    })),
  );
}
interface ProjectDetailProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectDetail({ params }: ProjectDetailProps) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const t = await getTranslations("projects");
  const locale = await getLocale();

  const isRTL = locale === "fa";

  const features = t.raw(`${project.key}.features`);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* HERO */}
        <section className="mb-24">
          <div className="relative overflow-hidden rounded-[32px] border border-gray-200 bg-white shadow-sm">
            {/* background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 opacity-80" />

            <div className="relative p-8 md:p-14">
              <div
                className={`max-w-4xl ${
                  isRTL ? "text-right mr-auto" : "text-left"
                }`}
              >
                <div className="inline-flex items-center rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 shadow-sm mb-6">
                  {isRTL ? "پروژه فول‌استک" : "Full-Stack Project"}
                </div>

                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight mb-8">
                  {t(`${project.key}.title`)}
                </h1>

                <p className="text-lg md:text-xl leading-9 text-gray-600 max-w-3xl">
                  {t(`${project.key}.description`)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section dir={isRTL ? "rtl" : "ltr"} className="mb-24">
          <div
            className={`flex items-center  justify-between mb-10 ${
              isRTL ? "flex-row-reverse " : ""
            }`}
          >
            <div className={`w-full ${isRTL ? "text-right" : "text-left"}`}>
              <p className="text-sm font-semibold  uppercase tracking-widest text-blue-600 mb-2">
                {isRTL ? "امکانات" : "Features"}
              </p>

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
                {isRTL ? "قابلیت‌های اصلی پروژه" : "Core Project Features"}
              </h2>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature: string, index: number) => (
              <div
                key={index}
                className="
          group
          rounded-3xl
          border border-gray-200
          bg-white
          p-6
          shadow-sm
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-xl
        "
              >
                <div
                  className={`
            w-12 h-12 rounded-2xl
            bg-blue-100
            flex items-center justify-center
            text-blue-700
            font-bold
            mb-5
            ${isRTL ? "mr-auto" : ""}
          `}
                >
                  {index + 1}
                </div>

                <p className="text-gray-700 leading-8 font-medium">{feature}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CHALLENGES */}
        <section className="mb-24">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Challenges */}
            <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className={`mb-6 ${isRTL ? "text-right" : "text-left"}`}>
                <p className="text-sm font-semibold uppercase tracking-widest text-red-500 mb-2">
                  {isRTL ? "چالش‌ها" : "Challenges"}
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                  {isRTL ? "چالش‌های فنی پروژه" : "Technical Challenges"}
                </h2>
              </div>

              <p
                className={`text-gray-600 leading-8 text-lg ${
                  isRTL ? "text-right" : "text-left"
                }`}
              >
                {t(`${project.key}.challenges`)}
              </p>
            </div>

            {/* Learned */}
            <div className="rounded-3xl border border-gray-200 bg-gradient-to-br from-gray-900 to-black p-8 shadow-xl">
              <div className={`mb-6 ${isRTL ? "text-right" : "text-left"}`}>
                <p className="text-sm font-semibold uppercase tracking-widest text-blue-400 mb-2">
                  {isRTL ? "تجربه" : "Experience"}
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-white">
                  {isRTL ? "آموخته‌های پروژه" : "What I Learned"}
                </h2>
              </div>

              <p
                className={`text-gray-300 leading-8 text-lg ${
                  isRTL ? "text-right" : "text-left"
                }`}
              >
                {t(`${project.key}.learned`)}
              </p>
            </div>
          </div>
        </section>

        {/* SCREENSHOTS */}
        {project.screenshots && project.screenshots.length > 0 && (
          <section className="mb-24">
            <div className={`mb-10 ${isRTL ? "text-right" : "text-left"}`}>
              <p className="text-sm font-semibold uppercase tracking-widest text-purple-600 mb-2">
                {isRTL ? "گالری پروژه" : "Project Gallery"}
              </p>

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
                {isRTL ? "اسکرین‌شات‌های پروژه" : "Project Screenshots"}
              </h2>
            </div>

            <div className="grid gap-8">
              {project.screenshots.map((image: string, index: number) => (
                <div
                  key={index}
                  className="
                      group
                      overflow-hidden
                      rounded-[28px]
                      border border-gray-200
                      bg-white
                      shadow-sm
                      transition-all
                      duration-300
                      hover:shadow-2xl
                    "
                >
                  <Image
                    src={image}
                    alt={`${project.key}-${index}`}
                    width={1600}
                    height={900}
                    className="
                        w-full
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-[1.02]
                      "
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* VIDEO */}
        {project.video && project.video.length > 0 && (
          <section className="mb-24">
            <div className={`mb-10 ${isRTL ? "text-right" : "text-left"}`}>
              <p className="text-sm font-semibold uppercase tracking-widest text-green-600 mb-2">
                {isRTL ? "دمو" : "Demo"}
              </p>

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
                {isRTL ? "ویدیوی پروژه" : "Project Walkthrough"}
              </h2>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-gray-200 bg-black shadow-xl">
              <video controls className="w-full">
                <source src={project.video} type="video/mp4" />
              </video>
            </div>
          </section>
        )}

        {/* NOTE */}
        <section>
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8">
            <div
              className={`flex items-start gap-4 ${
                isRTL ? "flex-row-reverse text-right" : ""
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center shrink-0">
                ⚠️
              </div>

              <div>
                <h3 className="text-lg font-bold text-amber-900 mb-3">
                  {isRTL ? "توضیحات پروژه" : "Project Note"}
                </h3>

                <p className="text-amber-800 leading-8">
                  {t(`${project.key}.note`)}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
