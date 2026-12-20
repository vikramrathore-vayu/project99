import React from "react";
import { FAQS } from "@/data/blog";
import { whatsappUrl } from "@/data/site";

export const metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about VAYU createX, Vikram Singh, remote social media management, Reels editing, UGC videos, and working internationally.",
};

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="bg-[#FAF7F2] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto max-w-[860px]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
          FAQ
        </p>
        <h1 className="mt-3 text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#121214]">
          Straight <span className="font-editorial italic text-[#C8102E] font-normal">answers.</span>
        </h1>
        <p className="mt-4 text-[16px] text-[#6A615D]">
          Everything brand owners usually ask before working with VAYU createX remotely.
        </p>

        <div className="mt-10 space-y-4">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-[#E5D4C8] bg-white p-6 shadow-[0_6px_18px_rgba(18,18,20,0.03)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold text-[#121214]">
                <span>{item.q}</span>
                <span className="text-[#C8102E] text-[20px] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5A524E]">
                {item.a}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={whatsappUrl("Hi Vikram! I have a question about working with VAYU createX.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-full bg-[#C8102E] px-7 text-[14px] font-semibold text-white hover:bg-[#8E1124] transition-colors"
          >
            Ask Anything on WhatsApp →
          </a>
        </div>
      </div>
    </div>
  );
}
