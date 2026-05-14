"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const locale = useLocale();

  const newLocale = locale === "en" ? "fa" : "en";

  // remove current locale from pathname
  const pathnameWithoutLocale = pathname.replace(`/${locale}`, "");

  return (
    <Link
      href={`/${newLocale}${pathnameWithoutLocale}`}
      className="
  inline-flex items-center gap-2
  px-4 py-2
  rounded-full
  bg-white/80 backdrop-blur
  border border-gray-200
  text-sm font-medium text-gray-700
  shadow-sm
  hover:bg-gray-100 hover:shadow
  transition-all duration-200
  "
    >
      🌐 {newLocale === "en" ? "English" : "فارسی"}
    </Link>
  );
}
