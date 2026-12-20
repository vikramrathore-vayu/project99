"use client";

import React, { useState } from "react";
import { GRAPHICS_GALLERY, PROJECTS, ProjectItem, SAMPLE_VIDEOS } from "@/data/site";
import { VideoShowcase } from "./VideoShowcase";

export function WorkInteractive() {
  const [selectedBrand, setSelectedBrand] = useState<ProjectItem | null>(null);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [showAllGfx, setShowAllGfx] = useState(false);

  const visibleGfx = showAllGfx ? GRAPHICS_GALLERY : GRAPHICS_GALLERY.slice(0, 8);

  return (
    <>
      {/* Clean Minimal Brand Grid with "See Real Work" Modal Trigger */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project, idx) => (
          <article
            key={project.id}
            className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-black/10 bg-white/85 p-6 backdrop-blur-md shadow-[0_10px_30px_rgba(17,17,17,0.05)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(17,17,17,0.09)]"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  {project.logo ? (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-black/10 bg-[#FAF5EE] p-1 shadow-sm">
                      <img
                        src={project.logo}
                        alt={`${project.title} logo`}
                        className="h-full w-full object-contain rounded-full"
                      />
                    </div>
                  ) : (
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-[18px] font-black text-white shadow-sm"
                      style={{ backgroundColor: project.accent }}
                    >
                      {project.title.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#6E6562]">
                      0{idx + 1} · {project.label}
                    </span>
                    <h3 className="text-[20px] font-bold leading-tight tracking-[-0.02em] text-[#111111]">
                      {project.title}
                    </h3>
                    {project.handle && (
                      <p className="text-[13px] text-[#6E6562]">{project.handle}</p>
                    )}
                  </div>
                </div>
                <div className="hidden sm:block text-right shrink-0">
                  <p className="text-[22px] font-black leading-none text-[#1D2433]">
                    {project.metric}
                  </p>
                  <p className="mt-1 text-[11px] text-[#6E6562]">{project.metricSub}</p>
                </div>
              </div>

              <p className="mt-5 text-[14px] leading-relaxed text-[#524B48]">
                {project.result}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-black/5 pt-4">
              <button
                type="button"
                onClick={() => setSelectedBrand(project)}
                className="inline-flex h-9 items-center rounded-full bg-[#1D2433] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#334155] cursor-pointer"
              >
                See Real Work →
              </button>
              {project.instagramUrl && (
                <a
                  href={project.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center rounded-full border border-black/15 bg-[#FAF5EE] px-4 text-[12px] font-semibold text-[#111111] transition-colors hover:border-[#1D2433]"
                >
                  Instagram ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Graphics & Carousels Gallery (Compact 8-card preview + Show All 37 toggle + Lightbox) */}
      <section className="mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6478]">
              Graphics &amp; Carousels
            </p>
            <h2 className="mt-2 text-[clamp(1.7rem,3.5vw,2.8rem)] font-bold tracking-[-0.03em] text-[#111111]">
              Designed posts &amp; creatives ({GRAPHICS_GALLERY.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowAllGfx((v) => !v)}
            className="inline-flex h-10 w-fit items-center rounded-full border border-black/15 bg-white px-5 text-[13px] font-semibold text-[#111111] transition-colors hover:border-[#1D2433] cursor-pointer"
          >
            {showAllGfx ? "Show Less ↑" : `Show All ${GRAPHICS_GALLERY.length} ↓`}
          </button>
        </div>

        <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {visibleGfx.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setLightboxImg(src)}
              className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_6px_20px_rgba(17,17,17,0.05)] cursor-pointer text-left"
            >
              <img
                src={src}
                alt={`VAYU createX graphic creative ${i + 1}`}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Smart Video Showcase (1 at a time + auto-pause on scroll) */}
      <section className="mt-20">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6478]">
          UGC &amp; Edited Video Samples
        </p>
        <h2 className="mt-2 text-[clamp(1.7rem,3.5vw,2.8rem)] font-bold tracking-[-0.03em] text-[#111111]">
          Short-form edits (tap to play).
        </h2>
        <p className="mt-1 text-[14px] text-[#6E6562]">
          Only one video plays at a time—and automatically pauses when you scroll past.
        </p>
        <VideoShowcase videos={SAMPLE_VIDEOS} />
      </section>

      {/* Brand "See Real Work" Modal */}
      {selectedBrand && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedBrand(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] bg-[#FAF5EE] p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-5">
              <div className="flex items-center gap-4">
                {selectedBrand.logo && (
                  <img
                    src={selectedBrand.logo}
                    alt={selectedBrand.title}
                    className="h-14 w-14 rounded-full border border-black/10 bg-white object-contain p-1"
                  />
                )}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B6478]">
                    {selectedBrand.label}
                  </p>
                  <h3 className="text-[22px] font-bold text-[#111111]">{selectedBrand.title}</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBrand(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-white text-[18px] text-[#111111] cursor-pointer"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-2xl bg-white p-4 border border-black/5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#5B6478]">Problem</p>
                <p className="mt-1 text-[13px] text-[#524B48]">{selectedBrand.problem}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#5B6478]">Approach</p>
                <p className="mt-1 text-[13px] text-[#524B48]">{selectedBrand.thoughtProcess}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#5B6478]">Result</p>
                <p className="mt-1 text-[13px] font-semibold text-[#111111]">{selectedBrand.result}</p>
              </div>
            </div>

            {selectedBrand.sampleImages && selectedBrand.sampleImages.length > 0 && (
              <div className="mt-6">
                <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#1D2433] mb-3">
                  Posts &amp; Creatives
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {selectedBrand.sampleImages.map((img) => (
                    <img
                      key={img}
                      src={img}
                      alt={selectedBrand.title}
                      className="aspect-[4/5] w-full rounded-xl object-cover border border-black/10"
                    />
                  ))}
                </div>
              </div>
            )}

            {selectedBrand.sampleVideos && selectedBrand.sampleVideos.length > 0 && (
              <div className="mt-6">
                <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#1D2433] mb-2">
                  UGC &amp; Edited Videos
                </p>
                <VideoShowcase videos={selectedBrand.sampleVideos} />
              </div>
            )}

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              {selectedBrand.instagramUrl && (
                <a
                  href={selectedBrand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-full bg-[#1D2433] px-5 text-[13px] font-semibold text-white"
                >
                  Open Instagram ↗
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedBrand(null)}
                className="inline-flex h-10 items-center rounded-full border border-black/15 bg-white px-5 text-[13px] font-medium text-[#111111] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox for Graphics */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxImg(null)}
        >
          <img
            src={lightboxImg}
            alt="Full preview"
            className="max-h-[90vh] max-w-full rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
