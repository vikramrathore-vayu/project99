"use client";

import React, { useState } from "react";
import { SITE, SERVICES, whatsappUrl } from "@/data/site";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Hi Vikram! I'm ${name || "reaching out from your website"}.`,
      brand ? `Brand / Page: ${brand}` : "",
      `Service: ${service}`,
      message ? `Details: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#FAF5EE] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1100px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
              Contact
            </p>
            <h1 className="mt-3 text-[clamp(2.3rem,5vw,4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#111111]">
              Let&apos;s build something{" "}
              <span className="italic text-[#C8102E]">real.</span>
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-[#6E6562]">
              Tell me about your brand and what you need help with. You&apos;ll talk directly with{" "}
              <strong>{SITE.founder}</strong>—no middlemen, no long sales scripts.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={whatsappUrl("Hi Vikram! I want to discuss social media management for my brand.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-5 transition-colors hover:border-[#C8102E]"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8102E]">
                    WhatsApp (Fastest)
                  </p>
                  <p className="mt-1 text-[16px] font-semibold text-[#111111]">
                    {SITE.whatsappDisplay}
                  </p>
                </div>
                <span className="text-[18px] text-[#C8102E]">→</span>
              </a>

              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-5 transition-colors hover:border-[#C8102E]"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8102E]">
                    Email
                  </p>
                  <p className="mt-1 truncate text-[15px] font-semibold text-[#111111]">
                    {SITE.email}
                  </p>
                </div>
                <span className="text-[18px] text-[#C8102E]">→</span>
              </a>

              <a
                href={SITE.instagramAgency}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-5 transition-colors hover:border-[#C8102E]"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C8102E]">
                    Instagram
                  </p>
                  <p className="mt-1 text-[16px] font-semibold text-[#111111]">
                    {SITE.instagramHandle}
                  </p>
                </div>
                <span className="text-[18px] text-[#C8102E]">→</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-[24px] border border-black/10 bg-white p-7 md:p-9 shadow-[0_12px_34px_rgba(17,17,17,0.05)]"
            >
              <h2 className="text-[20px] font-bold text-[#111111]">Send a quick brief</h2>
              <p className="mt-1 text-[13px] text-[#6E6562]">
                Submitting opens WhatsApp with your message ready to send.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. KL Rahul"
                    className="w-full rounded-xl border border-black/15 bg-[#FAF5EE]/60 px-4 py-3 text-[15px] outline-none focus:border-[#C8102E]"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                    Brand Name / Instagram Handle
                  </label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. @yourbrand"
                    className="w-full rounded-xl border border-black/15 bg-[#FAF5EE]/60 px-4 py-3 text-[15px] outline-none focus:border-[#C8102E]"
                  />
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                    Service Needed
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-[#FAF5EE]/60 px-4 py-3 text-[15px] outline-none focus:border-[#C8102E]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Full Social Media Package">Full Social Media Package</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-[#111111] mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your brand goals, current posting routine, or timeline..."
                    className="w-full rounded-xl border border-black/15 bg-[#FAF5EE]/60 px-4 py-3 text-[15px] outline-none focus:border-[#C8102E]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C8102E] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#A80D18] cursor-pointer"
                >
                  Send via WhatsApp →
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
