"use client";

import React from "react";
import { whatsappUrl } from "@/data/site";

/**
 * Subtle, non-annoying floating WhatsApp pill in the bottom-right corner.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl("Hi Vikram! I visited VAYU createX and want to connect.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-[#111111]/90 px-4 text-[13px] font-semibold text-white shadow-[0_10px_28px_rgba(17,17,17,0.22)] backdrop-blur-md transition-all duration-200 hover:bg-[#C8102E] hover:-translate-y-0.5"
    >
      <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
      <span>WhatsApp</span>
    </a>
  );
}
