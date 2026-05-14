"use client";

import React from "react";
import { projects } from "@/lib/data";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function ProjectsPage() {
  const t = useTranslations("projects");
  const locale = useLocale();

  const isRTL = locale === "fa";

  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      {/* Title */}
      <div className={`mb-12 ${isRTL ? "text-right" : "text-left"}`}>
        <h1 className="text-4xl font-extrabold text-gray-900">{t("title")}</h1>

        <p className="text-gray-600 mt-4 max-w-2xl leading-7">
          {t("description")}
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => {
          const hasLink = project.slug;

          return (
            <div
              key={index}
              className={`p-6 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-all duration-300 ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                {t(`${project.key}.title`)}
              </h2>

              <p className="text-gray-600 text-sm leading-7 mb-5">
                {t(`${project.key}.description`)}
              </p>

              {hasLink ? (
                <Link
                  href={`/${locale}/projects/${project.slug}`}
                  className="text-blue-600 font-medium hover:underline"
                >
                  {t("viewProject")}
                </Link>
              ) : (
                <span className="text-gray-400 font-medium italic">
                  {t("comingSoon")}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
