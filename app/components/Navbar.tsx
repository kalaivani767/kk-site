"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import { useT } from "./LanguageProvider";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#faf8f3]/95 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 xl:px-10 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo.png"
            alt="Kalaivani Real Estate"
            width={52}
            height={52}
            className="h-12 w-12 shrink-0 object-contain"
            priority
          />
          <div className="leading-tight">
            <p className="text-[15px] font-bold tracking-[0.15em] text-[#151a2d]">
              KALAIVANI
            </p>
            <p className="text-[10px] font-semibold tracking-[0.08em] text-[#8a601e] sm:whitespace-nowrap sm:tracking-[0.12em]">
              REAL ESTATE PVT LTD COMPANY
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`
                  group relative whitespace-nowrap text-[14px] tracking-[0.08em] xl:tracking-[0.12em]
                  font-medium 
                  transition-colors duration-300
                  ${
                    active
                      ? "text-[#8a601e]"
                      : "text-[#151a2d] hover:text-[#8a601e]"
                  }
                `}
              >
                {t(link.label).toUpperCase()}

                {/* Animated underline */}
                <span
                  className={`
                    absolute left-0 -bottom-0.5 h-[2px]
                    bg-[#c8974a]
                    transition-all duration-300 ease-out
                    ${
                      active
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }
                  `}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 shrink-0 sm:gap-4">
        {/* CTA */}
        <Link
          href="/contact#form"
          className="
            group hidden whitespace-nowrap md:inline-flex lg:hidden xl:inline-flex items-center gap-3
            bg-[#151a2d] text-[#c8974a]
            text-[14px] font-medium tracking-[0.1em]
            px-6 py-3
            transition-all duration-300
            hover:bg-[#1f2540]
            hover:-translate-y-[1px]
            shrink-0
          "
        >
          {t("ENQUIRE NOW")}

          <span
            className="
              inline-block
              transition-transform duration-300
              group-hover:translate-x-1
            "
          >
            →
          </span>
        </Link>

        <LanguageSwitcher />

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 text-[#151a2d]"
          aria-label={t("Toggle menu")}
          aria-expanded={open}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            {open ? (
              <path
                strokeLinecap="round"
                d="M6 6l12 12M18 6L6 18"
              />
            ) : (
              <path
                strokeLinecap="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            )}
          </svg>
        </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`
          lg:hidden overflow-hidden
          border-t border-black/5
          bg-[#faf8f3]
          transition-all duration-300 ease-out
          ${
            open
              ? "max-h-[500px] opacity-100"
              : "max-h-0 opacity-0"
          }
        `}
      >
        <nav className="flex flex-col gap-5 px-6 py-6">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`
                  relative w-fit
                  text-[14px]
                  tracking-[0.12em]
                  font-medium
                  transition-colors duration-300
                  ${
                    active
                      ? "text-[#8a601e]"
                      : "text-[#151a2d]"
                  }
                `}
              >
                {t(link.label).toUpperCase()}

                {active && (
                  <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-[#c8974a]" />
                )}
              </Link>
            );
          })}

          <Link
            href="/contact#form"
            onClick={() => setOpen(false)}
            className="
              inline-flex items-center justify-center gap-3
              bg-[#151a2d] text-[#c8974a]
              text-[14px] font-medium tracking-[0.1em]
              px-6 py-3 mt-2
              transition-all duration-300
              hover:bg-[#1f2540]
            "
          >
            {t("ENQUIRE NOW")}
            <span>→</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}