"use client";

import React from "react";
import { skills } from "@/lib/data";
import { useTranslations, useLocale } from "next-intl";

export default function Skills() {
  const t = useTranslations("skills");
  const locale = useLocale();

  const isRTL = locale === "fa";

  return (
    <section className="max-w-5xl mx-auto px-6 py-10">
      {/* Title */}
      <h2
        className={`text-3xl font-extrabold text-gray-900 mb-6 ${
          isRTL ? "text-right" : "text-left"
        }`}
      >
        {t("title")}
      </h2>

      {/* Description */}
      <p
        className={`text-gray-600 max-w-2xl mb-10 text-lg ${
          isRTL ? "text-right" : "text-left"
        }`}
      >
        {t("description")}
      </p>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div
            key={skill}
            className="px-4 py-3 text-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 font-medium shadow-sm hover:shadow-md hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 cursor-default"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
