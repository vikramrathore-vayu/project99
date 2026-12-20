"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { whatsappUrl } from "@/data/site";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsDark(document.body.classList.contains("dark-nav"));
    };
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isDark
          ? "bg-[#2A0A10]/90 border-b border-white/10 backdrop-blur-md"
          : "bg-[#FAF5EE]/92 border-b border-black/8 backdrop-blur-md md:bg-transparent md:border-b-0 md:backdrop-blur-none"
      }`}
    >
      <div className="mx-auto flex h-[60px] md:h-[82px] max-w-[1440px] items-center justify-between px-4 md:px-10">
        <Link
          href="/"
          className="inline-flex items-center transition-transform duration-200 hover:scale-[1.03]"
          aria-label="VAYU createX Home"
        >
          <Logo variant={isDark ? "light" : "default"} className="h-8 md:h-11 w-auto" />
        </Link>

        {/* Desktop Links (unchanged) */}
        <nav className="hidden md:flex items-center gap-7 rounded-full border border-black/5 bg-white/80 px-6 py-2.5 backdrop-blur-md shadow-[0_6px_24px_rgba(17,17,17,0.06)]">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[14px] tracking-[-0.01em] transition-colors ${
                  active
                    ? "font-semibold text-[#C8102E]"
                    : "font-medium text-[#6E6562] hover:text-[#111111]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={whatsappUrl("Hi Vikram! I visited VAYU createX and want to discuss social media management for my brand.")}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex h-[36px] md:h-[42px] items-center gap-1.5 md:gap-2 rounded-full px-3.5 md:px-5 text-[12px] md:text-[14px] font-medium transition-colors ${
            isDark
              ? "bg-[#FAF5EE] text-[#111111] hover:bg-white"
              : "bg-[#111111] text-[#FAF5EE] hover:bg-[#C8102E]"
          }`}
        >
          <span>Let&apos;s Talk</span>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>

      {/* Mobile: ALL 5 pages visible directly (no hamburger needed!) */}
      <nav
        className={`flex md:hidden items-center justify-between gap-1 px-3 pb-2 overflow-x-auto ${
          isDark ? "text-white" : "text-[#111111]"
        }`}
        aria-label="Mobile navigation"
      >
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
                active
                  ? "bg-[#C8102E] text-white"
                  : isDark
                  ? "text-white/80 hover:text-white"
                  : "text-[#524B48] hover:text-[#111111]"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
