"use client";

import React from "react";
import { projects } from "@/lib/data";
import { useTranslations, useLocale } from "next-intl";

export default function ProjectsPreview() {
  const t = useTranslations("projects");
  const locale = useLocale();

  const isRTL = locale === "fa";

  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-10">
      {/* Title */}
      <h2
        className={`text-3xl font-bold mb-6 ${
          isRTL ? "text-right" : "text-left"
        }`}
      >
        {t("title")}
      </h2>

      {/* Description */}
      <p
        className={`text-gray-600 max-w-2xl mb-10 ${
          isRTL ? "text-right" : "text-left"
        }`}
      >
        {t("description")}
      </p>

      {/* Projects Grid */}
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project, index) => {
          const hasLink = project.link && project.link !== "#";

          return (
            <div
              key={index}
              className={`p-6 border rounded-2xl bg-white hover:shadow-md transition ${
                isRTL ? "text-right" : "text-left"
              }`}
            >
              {/* Project Title */}
              <h3 className="text-xl font-semibold mb-3 text-gray-900">
                {t(`${project.key}.title`)}
              </h3>

              {/* Project Description */}
              <p className="text-gray-600 leading-7 mb-5">
                {t(`${project.key}.description`)}
              </p>

              {/* Project Link */}
              {hasLink ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm font-medium text-blue-600 hover:underline"
                >
                  {t("viewProject")}
                </a>
              ) : (
                <span className="inline-block text-sm font-medium text-gray-400 italic cursor-not-allowed">
                  {t("comingSoon")}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
