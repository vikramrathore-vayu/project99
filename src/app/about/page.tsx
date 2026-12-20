import React from "react";
import Link from "next/link";
import { SITE, whatsappUrl } from "@/data/site";

export const metadata = {
  title: "About — VAYU createX",
  description:
    "Meet Vikram Singh, solo founder of VAYU createX. Based in India, helping brands worldwide with social media management, Reels, and UGC.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF5EE] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
          {/* Founder Portrait */}
          <div className="md:col-span-5">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-[24px] border border-black/10 bg-[#E2CBBF]/45 shadow-[0_14px_40px_rgba(17,17,17,0.08)] flex flex-col items-center justify-center p-8 text-center">
              {SITE.founderPhoto ? (
                <img
                  src={SITE.founderPhoto}
                  alt={SITE.founder}
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#C8102E] text-[26px] font-black italic text-white">
                    VS
                  </div>
                  <p className="mt-5 text-[16px] font-bold text-[#111111]">{SITE.founder}</p>
                  <p className="mt-1 text-[13px] text-[#6E6562]">
                    Add your real portrait in{" "}
                    <code className="text-[#C8102E]">public/images/vikram.jpg</code>
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Story */}
          <div className="md:col-span-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
              Solo Founder · Honest &amp; Remote
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#111111]">
              Hi, I&apos;m {SITE.founder}.
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-[#524B48]">
              I run <strong>{SITE.brand}</strong> as a solo founder based in India, working remotely
              with brands worldwide. No fake office photos, no inflated agency promises—just direct
              communication with the person actually researching, scripting, and editing your
              content.
            </p>
            <p className="mt-4 text-[16px] leading-relaxed text-[#524B48]">
              My focus is simple: understand what your audience stops scrolling for, build a clean
              content system around it, and stay consistent every week so your Instagram feels alive
              and trustworthy on mobile.
            </p>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-black/10 bg-white p-4">
                <p className="text-[22px] font-black text-[#C8102E]">2.8M+</p>
                <p className="mt-1 text-[12px] text-[#6E6562]">Top personal Reel reach</p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-4">
                <p className="text-[22px] font-black text-[#111111]">390K</p>
                <p className="mt-1 text-[12px] text-[#6E6562]">30-day growth test</p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-4 col-span-2 sm:col-span-1">
                <p className="text-[22px] font-black text-[#111111]">100%</p>
                <p className="mt-1 text-[12px] text-[#6E6562]">Direct founder work</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappUrl("Hi Vikram! I read your About page and want to discuss working together.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-full bg-[#C8102E] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#A80D18]"
              >
                Message on WhatsApp →
              </a>
              <Link
                href="/work"
                className="inline-flex h-12 items-center rounded-full border border-black/15 bg-white px-6 text-[14px] font-medium text-[#111111] transition-colors hover:border-[#C8102E]"
              >
                See Real Work
              </Link>
            </div>
          </div>
        </div>

        {/* Certificates & Awards Section */}
        <section className="mt-20">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
            Authenticity &amp; Recognition
          </p>
          <h2 className="mt-2 text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-[-0.03em] text-[#111111]">
            Certificates &amp; <span className="italic text-[#C8102E]">Awards.</span>
          </h2>
          <p className="mt-2 max-w-xl text-[15px] text-[#6E6562]">
            Verified digital marketing training, SEO recognition, and live campaign certifications.
          </p>
          <div className="mt-7 overflow-hidden rounded-[24px] border border-black/10 bg-white p-3 shadow-[0_14px_40px_rgba(17,17,17,0.07)]">
            <img
              src="/images/proof/certificates.webp"
              alt="Vikram Singh certificates and awards"
              className="w-full rounded-2xl object-cover"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
