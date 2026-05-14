"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";

import { Link } from "@/lib/navigation";

import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";

export default function Navbar() {
  const t = useTranslations("navbar");

  const locale = useLocale();

  const isRTL = locale === "fa";

  const [isOpen, setIsOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const pathname = usePathname();

  const navLinks = [
    { name: t("home"), href: "/" },
    { name: t("projects"), href: "/projects" },
    { name: t("contact"), href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-md" : "bg-white/60"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* RIGHT SIDE */}
        <div className="flex items-center justify-between w-full">
          {/* English Layout */}
          {!isRTL && (
            <>
              <Link href="/" className="flex items-center gap-2 cursor-pointer">
                <Image
                  src="/logo.jpg"
                  alt="Toghraee logo"
                  width={64}
                  height={64}
                  className="rounded-full object-cover border border-gray-200 shadow-sm"
                />

                <span className="text-sm text-gray-500 ml-2">{t("role")}</span>
              </Link>

              {/* Desktop Menu */}
              <div className="hidden md:flex gap-8 items-center">
                {navLinks.map((link) => {
                  const isActive = pathname === `/${locale}${link.href}`;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`relative font-medium transition-colors duration-300 group ${
                        isActive
                          ? "text-blue-600"
                          : "text-gray-700 hover:text-blue-500"
                      }`}
                    >
                      {link.name}

                      <span
                        className={`absolute left-0 -bottom-1 h-0.5 bg-blue-600 origin-left transform transition-transform duration-300 scale-x-0 group-hover:scale-x-100 ${
                          isActive ? "scale-x-100" : ""
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>
            </>
          )}

          {/* Persian Layout */}
          {isRTL && (
            <>
              {/* Desktop Menu */}
              <div className="hidden md:flex gap-8 items-center">
                {navLinks.map((link) => {
                  const isActive = pathname === `/${locale}${link.href}`;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`relative font-medium transition-colors duration-300 group ${
                        isActive
                          ? "text-blue-600"
                          : "text-gray-700 hover:text-blue-500"
                      }`}
                    >
                      {link.name}

                      <span
                        className={`absolute left-0 -bottom-1 h-0.5 bg-blue-600 origin-left transform transition-transform duration-300 scale-x-0 group-hover:scale-x-100 ${
                          isActive ? "scale-x-100" : ""
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>

              {/* Logo */}
              <Link href="/" className="flex items-center cursor-pointer">
                <Image
                  src="/logo.jpg"
                  alt="Toghraee logo"
                  width={64}
                  height={64}
                  className="rounded-full object-cover border border-gray-200 shadow-md hover:scale-105 transition"
                />

                <span className="text-sm text-gray-500 mr-2">{t("role")}</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={toggleMenu} aria-label="Toggle Menu">
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 bg-white/90 backdrop-blur-lg z-40 flex flex-col items-center justify-center gap-6 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {navLinks.map((link) => {
          const isActive = pathname === `/${locale}${link.href}`;

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-xl font-semibold transition-colors duration-300 ${
                isActive ? "text-blue-600" : "text-gray-800 hover:text-blue-500"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
