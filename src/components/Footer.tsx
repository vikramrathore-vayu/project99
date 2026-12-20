import React from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { SITE, whatsappUrl } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative bg-[#111113] text-[#FAF5EE] border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10 py-14 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo variant="light" className="h-10 w-auto mb-5" />
            <p className="text-[15px] leading-relaxed text-[#A3A3AA] max-w-sm">
              Social media management, short-form Reels, UGC videos, and editorial graphic systems.{" "}
              <span className="text-white">{SITE.positioning}.</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappUrl("Hi Vikram! I want to talk about social media management for my brand.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8102E] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[#A80D18]"
              >
                WhatsApp {SITE.whatsappDisplay}
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-[14px] font-medium text-[#FAF5EE] transition-colors hover:bg-white/10"
              >
                Email Us
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7D7D85] mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[#D4D4D8]">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/work" className="hover:text-white transition-colors">Work &amp; Case Studies</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Founder</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog &amp; Insights</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#7D7D85] mb-4">
              Connect
            </h3>
            <ul className="space-y-2.5 text-[15px] text-[#D4D4D8]">
              <li>
                <a
                  href={SITE.instagramAgency}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Instagram — {SITE.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="text-[#A3A3AA]">Founder: {SITE.founder}</li>
              <li className="text-[#E5D4C8] text-[13px] font-medium">Udyam Registered Agency (India)</li>
              <li className="text-[#A3A3AA]">{SITE.positioning}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#7D7D85]">
          <p>© 2026 {SITE.brand}. All rights reserved.</p>
          <p>Ideas into Impact.</p>
        </div>
      </div>
    </footer>
  );
}
