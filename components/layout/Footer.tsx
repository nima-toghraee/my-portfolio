"use client";

import React from "react";
import { profile } from "@/lib/data";
import Link from "next/link";
import { FiMail, FiPhone, FiGithub, FiLinkedin } from "react-icons/fi";
import { useTranslations, useLocale } from "next-intl";

export default function Footer() {
  const year = new Date().getFullYear();
  const t = useTranslations("footer");
  const locale = useLocale();

  const isRTL = locale === "fa";

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 py-12 mt-16">
      <div
        className={`max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center md:items-start gap-8 ${
          isRTL ? "md:flex-row-reverse justify-between" : "md:justify-between"
        }`}
      >
        {/* Contact */}
        <div
          className={`space-y-3 ${
            isRTL ? "text-center md:text-right" : "text-center md:text-left"
          }`}
        >
          {profile.email && (
            <div
              className={`flex items-center gap-2 text-gray-600 dark:text-gray-400 ${
                isRTL
                  ? "justify-center md:justify-end"
                  : "justify-center md:justify-start"
              }`}
            >
              <FiMail className="text-lg shrink-0" />

              <a
                href={`mailto:${profile.email}`}
                className="text-black dark:text-white underline hover:text-blue-600 transition"
              >
                {profile.email}
              </a>
            </div>
          )}

          {profile.phone && (
            <div
              className={`flex items-center gap-2 text-gray-600 dark:text-gray-400 ${
                isRTL
                  ? "justify-center md:justify-end"
                  : "justify-center md:justify-start"
              }`}
            >
              <FiPhone className="text-lg shrink-0" />

              <a
                href={`tel:${profile.phone}`}
                className="text-black dark:text-white underline hover:text-blue-600 transition"
              >
                {profile.phone}
              </a>
            </div>
          )}
        </div>

        {/* Socials */}
        <div className="flex items-center gap-5">
          {profile.socials?.map((s) => {
            const Icon =
              s.label.toLowerCase() === "github"
                ? FiGithub
                : s.label.toLowerCase() === "linkedin"
                  ? FiLinkedin
                  : FiMail;

            return (
              <Link
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition font-medium"
              >
                <Icon className="text-lg" />

                <span className="hidden sm:inline">{s.label}</span>
              </Link>
            );
          })}
        </div>

        {/* Copyright */}
        <div
          className={`text-sm text-gray-400 text-center ${
            isRTL ? "md:text-left" : "md:text-right"
          }`}
        >
          © {year} {profile.name}. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
