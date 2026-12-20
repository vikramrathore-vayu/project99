import React from "react";
import Link from "next/link";
import { SITE } from "@/data/site";
import { WorkInteractive } from "@/components/WorkInteractive";

export const metadata = {
  title: "Work & Case Studies — VAYU createX",
  description:
    "Real social media management, carousels, graphics, Reels, and brand case studies from VAYU createX.",
};

export default function WorkPage() {
  return (
    <div className="bg-[#FAF5EE] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1280px]">
        {/* Brand-Colored Portfolio PDF Banner (Crimson Red + Warm Cream + White) */}
        <div className="mb-14 rounded-[28px] border border-white/25 bg-gradient-to-br from-[#C8102E] via-[#A80D18] to-[#2A0A10] p-7 md:p-11 text-[#FAF5EE] shadow-[0_20px_50px_rgba(200,16,46,0.22)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FAF5EE]">
              Portfolio Deck
            </span>
            <h1 className="mt-3 text-[clamp(2rem,4.5vw,3.3rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              Open or Download Portfolio PDF
            </h1>
            <p className="mt-2 text-[15px] text-white/85">
              View the full deck right in your browser—or tap once to save it to your phone.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE.portfolioPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 shrink-0 items-center gap-2 rounded-full bg-[#FAF5EE] px-7 text-[15px] font-bold text-[#111111] shadow-xl transition-transform hover:scale-[1.03] hover:bg-white"
            >
              <span>Open PDF</span>
              <span className="text-[#C8102E]">↗</span>
            </a>
            <a
              href={SITE.portfolioPdf}
              download="VAYU-createX-Portfolio.pdf"
              className="inline-flex h-13 shrink-0 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <span>Download</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        <div className="mb-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
            Brands &amp; Work
          </p>
          <h2 className="mt-2 text-[clamp(1.8rem,4vw,3rem)] font-bold tracking-[-0.03em] text-[#111111]">
            Real brands. Clean <span className="italic text-[#C8102E]">execution.</span>
          </h2>
        </div>

        <WorkInteractive />

        <div className="mt-16 rounded-3xl bg-[#2A0A10] p-8 md:p-12 text-center text-[#FAF5EE]">
          <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-[-0.03em]">
            Ready to build something consistent?
          </h2>
          <p className="mt-3 text-[15px] text-[#E2CBBF]/85 max-w-lg mx-auto">
            Let&apos;s look at your current Instagram and map out a clear monthly plan—remote, fast,
            and focused on real attention.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-full bg-[#C8102E] px-7 text-[14px] font-semibold text-white hover:bg-[#A80D18] transition-colors"
            >
              Get in Touch →
            </Link>
            <Link
              href="/services"
              className="inline-flex h-12 items-center rounded-full border border-white/20 px-7 text-[14px] font-medium text-white hover:bg-white/10 transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
