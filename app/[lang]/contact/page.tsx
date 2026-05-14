"use client";

import React from "react";
import { profile } from "@/lib/data";
import { Mail, Phone, Github, Linkedin } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("contact");
  const locale = useLocale();

  const isRTL = locale === "fa";

  return (
    <main className="max-w-4xl mx-auto px-6 py-20">
      {/* Title */}
      <h1
        className={`text-4xl font-extrabold text-gray-900 mb-12 ${
          isRTL ? "text-right" : "text-left"
        }`}
      >
        {t("title")}
      </h1>

      {/* Contact Info */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Email & Phone */}
        <div className="space-y-6">
          <div
            className={`flex items-center gap-4 p-5 rounded-2xl border bg-white shadow-sm hover:shadow-md transition ${
              isRTL ? "flex-row-reverse text-right" : ""
            }`}
          >
            <Mail className="text-blue-600 shrink-0" />

            <a
              href={`mailto:${profile.email}`}
              className="text-gray-900 font-medium hover:text-blue-600 transition"
            >
              {profile.email}
            </a>
          </div>

          {profile.phone && (
            <div
              className={`flex items-center gap-4 p-5 rounded-2xl border bg-white shadow-sm hover:shadow-md transition ${
                isRTL ? "flex-row-reverse text-right" : ""
              }`}
            >
              <Phone className="text-green-600 shrink-0" />

              <a
                href={`tel:${profile.phone}`}
                className="text-gray-900 font-medium hover:text-green-600 transition"
              >
                {profile.phone}
              </a>
            </div>
          )}
        </div>

        {/* Right: Socials */}
        <div className="space-y-4">
          {profile.socials.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-3 p-5 rounded-2xl border bg-white shadow-sm hover:shadow-md transition font-medium text-gray-900 hover:text-blue-600 ${
                isRTL ? "flex-row-reverse text-right" : ""
              }`}
            >
              {s.label.toLowerCase().includes("github") && <Github />}
              {s.label.toLowerCase().includes("linkedin") && <Linkedin />}

              <span>{s.label}</span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
