"use client";

import React from "react";
import { experience } from "@/lib/data";
import { useTranslations, useLocale } from "next-intl";

export default function Experience() {
  const t = useTranslations("experience");
  const locale = useLocale();

  const isRTL = locale === "fa";

  return (
    <section className="max-w-5xl mx-auto px-6 py-10">
      {/* Title */}
      <h2
        className={`text-3xl font-extrabold text-gray-900 mb-10 ${
          isRTL ? "text-right" : "text-left"
        }`}
      >
        {t("title")}
      </h2>

      {/* Experience List */}
      <div className="space-y-8">
        {experience.map((job, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300"
          >
            {/* Header */}
            <div
              className={`flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4`}
            >
              <h3
                className={`text-xl font-semibold text-gray-900 ${
                  isRTL ? "text-right" : "text-left"
                }`}
              >
                {t(`${job.key}.role`)} — {job.company}
              </h3>

              <span className="text-sm text-gray-500 whitespace-nowrap">
                {job.period}
              </span>
            </div>

            {/* Description */}
            <ul
              className={`space-y-3 text-gray-700 text-base leading-7 ${
                isRTL ? "list-disc pr-5 text-right" : "list-disc pl-5 text-left"
              }`}
            >
              {(t.raw(`${job.key}.descriptions`) as string[]).map((desc, i) => (
                <li key={i}>{desc}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
