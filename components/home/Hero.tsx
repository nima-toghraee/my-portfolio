"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/lib/navigation";

import { profile } from "@/lib/data";

export default function Hero() {
  const t = useTranslations("home");
  const locale = useLocale();

  const isRTL = locale === "fa";

  return (
    <section
      className={`max-w-5xl mx-auto px-6 py-8 ${
        isRTL ? "text-right" : "text-left"
      }`}
    >
      {/* Intro */}
      <p className="text-sm text-gray-400 mb-2">{t("intro")}</p>

      {/* Name */}
      <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight text-gray-900">
        {t("name")}
      </h1>

      {/* Title */}
      <p className="mt-3 text-2xl font-semibold text-blue-600">{t("title")}</p>

      {/* About */}
      <p className="mt-6 text-gray-600 max-w-2xl leading-relaxed text-lg">
        {t("about")}
      </p>

      {/* CTA Buttons */}
      <div
        className={`mt-10 flex flex-col sm:flex-row gap-4 sm:items-center ${
          isRTL ? "sm:justify-end" : "sm:justify-start"
        }`}
      >
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-7 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold shadow-lg hover:from-blue-500 hover:to-blue-400 transition-all duration-300"
        >
          {t("contact")}
        </Link>

        <Link
          href="/projects"
          className="inline-flex items-center justify-center px-7 py-3 rounded-2xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300"
        >
          {t("projects")}
        </Link>
      </div>
    </section>
  );
}
