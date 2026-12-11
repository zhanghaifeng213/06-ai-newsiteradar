"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { locales, localeLabels, type Locale } from "@/data/site-data";
import { ChevronDown } from "lucide-react";

const navLinks = [
  { href: "", label: "New sites" },
  { href: "/categories", label: "Categories" },
  { href: "/niches", label: "Niches" },
  { href: "/weekly", label: "Weekly" },
];

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const basePath = `/${locale}`;

  return (
    <header
      className="border-b"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-3">
        <Link
          href={basePath}
          className="flex items-center gap-2 text-[15px] font-semibold"
          style={{ color: "var(--ink)" }}
        >
          <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="var(--signal)" strokeWidth="3" />
            <circle cx="16" cy="16" r="5" fill="var(--signal)" />
            <line x1="16" y1="2" x2="16" y2="8" stroke="var(--signal)" strokeWidth="2" />
            <line x1="16" y1="24" x2="16" y2="30" stroke="var(--signal)" strokeWidth="2" />
            <line x1="2" y1="16" x2="8" y2="16" stroke="var(--signal)" strokeWidth="2" />
            <line x1="24" y1="16" x2="30" y2="16" stroke="var(--signal)" strokeWidth="2" />
          </svg>
          New Site Radar
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const fullHref = `${basePath}${link.href}`;
            const isActive =
              link.href === ""
                ? pathname === basePath || pathname === `${basePath}/`
                : pathname.startsWith(fullHref);
            return (
              <Link
                key={link.href}
                href={fullHref}
                className="rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors hover:bg-gray-100"
                style={{
                  color: isActive ? "var(--signal)" : "var(--ink-2)",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="relative" ref={langRef}>
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-[12px] font-medium transition-colors hover:bg-gray-50"
            style={{
              color: "var(--ink-2)",
              borderColor: "var(--line)",
            }}
          >
            {localeLabels[locale]}
            <ChevronDown className="h-3 w-3" />
          </button>
          {langOpen && (
            <div
              className="absolute right-0 z-50 mt-1 min-w-[140px] rounded-lg border bg-white py-1 shadow-lg"
              style={{ borderColor: "var(--line)" }}
            >
              {locales.map((l) => (
                <Link
                  key={l}
                  href={pathname.replace(`/${locale}`, `/${l}`)}
                  className="block px-3 py-1.5 text-[12px] hover:bg-gray-50"
                  style={{
                    color: l === locale ? "var(--signal)" : "var(--ink)",
                  }}
                  onClick={() => setLangOpen(false)}
                >
                  {localeLabels[l]}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
