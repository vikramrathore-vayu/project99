import React from "react";
import { SERVICES, whatsappUrl } from "@/data/site";

export const metadata = {
  title: "Services — VAYU createX",
  description:
    "Social media management, short-form Reels editing, UGC videos, and editorial graphic design for brands worldwide.",
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Brand & Competitor Research",
    desc: "We audit your profile, audience questions, and what is already working in your niche before writing a single script.",
  },
  {
    step: "02",
    title: "Monthly Plan & Hook Scripting",
    desc: "You get a clear calendar of Reels, UGC concepts, and graphic posts—built to stop scrolling in the first 2 seconds.",
  },
  {
    step: "03",
    title: "Remote Creation & Editing",
    desc: "You drop raw clips or photos in a shared Drive/WhatsApp folder. We handle editing, captions, design, and formatting.",
  },
  {
    step: "04",
    title: "Publish, Review & Iterate",
    desc: "Safe scheduling via Meta Business Suite (no password sharing needed). Every month we double down on what performed best.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#FAF5EE] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1280px]">
        <div className="max-w-2xl mb-14">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
            Services
          </p>
          <h1 className="mt-3 text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#111111]">
            Focused on what grows your{" "}
            <span className="italic text-[#C8102E]">brand.</span>
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[#6E6562]">
            Social Media Management is the core offer—backed by Reels editing, UGC videos, and
            graphic design. Additional needs are scoped cleanly on call.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((svc) => (
            <div
              key={svc.id}
              className="flex flex-col justify-between rounded-[24px] border border-black/10 bg-white p-7 md:p-9 shadow-[0_8px_24px_rgba(17,17,17,0.04)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-bold text-[#C8102E]">{svc.number}</span>
                  <span className="rounded-full bg-[#FAF5EE] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6562]">
                    {svc.tag}
                  </span>
                </div>
                <h2 className="mt-5 text-[24px] md:text-[28px] font-bold tracking-[-0.025em] text-[#111111]">
                  {svc.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#6E6562]">
                  {svc.shortDesc}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {svc.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2.5 text-[14px] text-[#2B2725]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8102E]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={whatsappUrl(`Hi Vikram! I'm interested in ${svc.title} for my brand.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#111111] px-6 text-[14px] font-medium text-white transition-colors hover:bg-[#C8102E]"
              >
                Get Custom Scope →
              </a>
            </div>
          ))}
        </div>

        {/* Simple Remote Workflow */}
        <div className="mt-20 rounded-[28px] bg-[#111113] p-8 md:p-14 text-[#FAF5EE]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
            How We Work Remotely
          </p>
          <h2 className="mt-2 text-[clamp(1.8rem,4vw,3rem)] font-bold tracking-[-0.03em]">
            Zero daily hassle. Clear process.
          </h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((p) => (
              <div
                key={p.step}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <span className="text-[12px] font-bold text-[#E2CBBF]">{p.step}</span>
                <h3 className="mt-3 text-[17px] font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#A3A3AA]">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
