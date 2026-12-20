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
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="mx-auto flex h-[74px] md:h-[82px] max-w-[1440px] items-center justify-between px-5 md:px-10">
        <Link
          href="/"
          className="pointer-events-auto inline-flex items-center transition-transform duration-200 hover:scale-[1.03]"
          aria-label="VAYU createX Home"
        >
          <Logo variant={isDark ? "light" : "default"} className="h-9 md:h-11 w-auto" />
        </Link>

        {/* Desktop Links */}
        <nav className="pointer-events-auto hidden md:flex items-center gap-7 rounded-full border border-black/5 bg-white/70 px-6 py-2.5 backdrop-blur-md shadow-[0_6px_24px_rgba(17,17,17,0.06)]">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`vx-nav-link text-[14px] tracking-[-0.01em] transition-colors ${
                  active
                    ? "vx-nav-link-active font-semibold text-[#C8102E]"
                    : "font-medium text-[#6E6562] hover:text-[#111111]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="pointer-events-auto flex items-center gap-3">
          <a
            href={whatsappUrl("Hi Vikram! I visited VAYU createX and want to discuss social media management for my brand.")}
            target="_blank"
            rel="noopener noreferrer"
            className="vx-nav-btn inline-flex h-[40px] md:h-[42px] items-center gap-2 rounded-full bg-[#111111] px-4 md:px-5 text-[13px] md:text-[14px] font-medium text-[#FAF5EE] transition-colors hover:bg-[#C8102E]"
          >
            <span>Let&apos;s Talk</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="vx-burger flex md:hidden h-[40px] w-[40px] flex-col items-center justify-center gap-[5px] rounded-full border border-black/10 bg-white/85 backdrop-blur-md"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            <span
              className={`block h-[2px] w-4 bg-[#111111] transition-transform duration-200 ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-4 bg-[#111111] transition-transform duration-200 ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="pointer-events-auto md:hidden mx-4 mt-1 rounded-2xl border border-black/10 bg-[#FAF5EE]/98 p-4 shadow-2xl backdrop-blur-lg">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-xl px-4 py-3 text-[16px] font-medium transition-colors ${
                    active
                      ? "bg-[#C8102E] text-white"
                      : "text-[#111111] hover:bg-[#E2CBBF]/40"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
