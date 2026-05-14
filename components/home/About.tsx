"use client";

import { profile } from "@/lib/data";
import { useTranslations, useLocale } from "next-intl";
import { User, Calendar, GraduationCap, MapPin, Mail } from "lucide-react";

export default function About() {
  const t = useTranslations("about");
  const locale = useLocale();

  const isRTL = locale === "fa";

  return (
    <div className="sticky top-28">
      <div className="relative max-w-xl rounded-3xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
        {/* Accent */}
        <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-gradient-to-r from-blue-600 to-blue-400" />

        <h2 className="text-2xl font-bold mb-6">{t("personalInformation")}</h2>

        <ul className="space-y-4 text-sm">
          {[
            {
              label: t("name"),
              value: t("nameValue"),
              icon: <User size={16} />,
            },
            {
              label: t("age"),
              value: profile.age,
              icon: <Calendar size={16} />,
            },
            {
              label: t("education"),
              value: t("educationValue"),
              icon: <GraduationCap size={16} />,
            },
            {
              label: t("location"),
              value: t("locationValue"),
              icon: <MapPin size={16} />,
            },
            {
              label: t("email"),
              value: (
                <a
                  href={`mailto:${profile.email}`}
                  className="text-blue-600 hover:text-blue-500 underline-offset-4 hover:underline transition"
                >
                  {profile.email}
                </a>
              ),
              icon: <Mail size={16} />,
            },
          ].map((item) => (
            <li
              key={item.label}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2 text-gray-500 font-medium">
                <span className="text-gray-400">{item.icon}</span>
                <span>{item.label}</span>
              </div>

              <span
                className={`text-gray-900 font-semibold ${
                  isRTL ? "text-left" : "text-right"
                }`}
              >
                {item.value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
