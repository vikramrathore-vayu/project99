"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SAMPLE_VIDEOS, SERVICES, SITE, WHEEL_CARDS, whatsappUrl } from "@/data/site";

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function eInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const PIXEL_ICONS = [
  // reel / film
  [
    ".kkkkkkk.",
    "krrkrkkrr",
    "kkkkkkkkk",
    "kwwwwwwwk",
    "kwwkwwwwk",
    "kwwkkwwwk",
    "kwwkwwwwk",
    "kwwwwwwwk",
    ".kkkkkkk.",
  ],
  // spark / star
  [
    "....r....",
    "....r....",
    "...rrr...",
    "..rwkwr..",
    "rrkwwwkrr",
    "..rwkwr..",
    "...rrr...",
    "....r....",
    "....r....",
  ],
  // chart / growth
  [
    ".......rr",
    "......rrr",
    ".....r..r",
    "....r...r",
    "...r..k..",
    "..r..kk..",
    ".r..kkk..",
    "r..kkkk..",
    "kkkkkkkkk",
  ],
  // grid / posts
  [
    "kkk.kkk..",
    "krk.kwk..",
    "kkk.kkk..",
    ".........",
    "kkk.kkk..",
    "kwk.krk..",
    "kkk.kkk..",
    ".........",
    ".........",
  ],
  // camera
  [
    "..kkkk...",
    "kkkkkkkkk",
    "kwwkkkwwk",
    "kwkrrrkww",
    "kwkrwrkww",
    "kwkrrrkww",
    "kwwkkkwwk",
    "kkkkkkkkk",
    ".........",
  ],
];

function PixelIcon({ rows, size = 34 }: { rows: string[]; size?: number }) {
  const colorMap: Record<string, string> = {
    k: "#111111",
    r: "#C8102E",
    w: "#FFFFFF",
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 9 9"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rows.map((row, y) =>
        row.split("").map((ch, x) =>
          colorMap[ch] ? (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="1.02"
              height="1.02"
              fill={colorMap[ch]}
            />
          ) : null
        )
      )}
    </svg>
  );
}

const TONE_CLASSES: Record<string, string> = {
  crimson: "bg-[#C8102E]/90 text-white border-white/25 backdrop-blur-md",
  cream: "bg-white/75 text-[#111111] border-white/60 backdrop-blur-md",
  charcoal: "bg-[#2A0A10]/88 text-[#FAF5EE] border-white/20 backdrop-blur-md",
  beige: "bg-[#E2CBBF]/80 text-[#111111] border-white/50 backdrop-blur-md",
};

export function TidewellHome() {
  const storyRef = useRef<HTMLElement | null>(null);
  const manifestoRef = useRef<HTMLElement | null>(null);
  const cardsContainerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const heroTextRef = useRef<HTMLDivElement | null>(null);
  const processRef = useRef<HTMLDivElement | null>(null);
  const skyPanelRef = useRef<HTMLDivElement | null>(null);
  const skyInnerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setIntroDone(true), 1100);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();

    // Per-card current pose [x, y, rot, scale, opacity]
    const curPoses = WHEEL_CARDS.map(() => [0, 0, 0, 1, 0]);
    let skyProgressCur = 0;

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      const W = window.innerWidth;
      const H = window.innerHeight;
      const isMobile = W < 820 && W < H * 1.15;

      const cw = isMobile ? Math.min(W * 0.34, H * 0.21, 155) : Math.min((W / 1440) * 214, (H / 780) * 214, 224);
      const ch = cw * 1.3;

      const storyEl = storyRef.current;
      const manifestoEl = manifestoRef.current;

      if (storyEl) {
        const rect = storyEl.getBoundingClientRect();
        const scrollable = Math.max(1, storyEl.offsetHeight - H);
        const p = clamp(-rect.top / scrollable, 0, 1);

        // Hero headline fades cleanly before touching fixed nav
        if (heroTextRef.current) {
          const heroOpacity = clamp(1 - p / 0.08, 0, 1);
          const heroY = -p * H * 0.8;
          heroTextRef.current.style.opacity = String(heroOpacity);
          heroTextRef.current.style.transform = `translate3d(0, ${heroY}px, 0)`;
        }

        // Process block fades in after fan starts scattering
        if (processRef.current) {
          const pr = clamp((p - 0.06) / 0.08, 0, 1);
          const prOut = clamp(1 - (p - 0.62) / 0.08, 0, 1);
          const opacity = Math.min(pr, prOut);
          processRef.current.style.opacity = String(opacity);
          processRef.current.style.transform = `translate3d(-50%, ${lerp(18, 0, pr)}px, 0)`;
          processRef.current.style.pointerEvents = opacity > 0.3 ? "auto" : "none";
        }

        // Card math (Tidewell-inspired Fan -> Scatter -> Pile -> Rotating Wheel)
        const step = (R: number) => 2 * Math.asin(clamp((1.06 * cw) / (2 * R), -1, 1));
        const scatterBlend = eInOut(clamp((p - 0.02) / 0.12, 0, 1));
        const pileBlend = eInOut(clamp((p - 0.24) / 0.14, 0, 1));
        const wheelBlend = eInOut(clamp((p - 0.38) / 0.14, 0, 1));
        const wheelTurn = eInOut(clamp((p - 0.50) / 0.16, 0, 1));

        const fanR = isMobile ? W * 1.35 : (1200 * W) / 1440;
        const fanStep = step(fanR);
        const fanCx = W * 0.5;
        const fanCy = H * (isMobile ? 0.84 : 0.88) + fanR;

        const wheelR = isMobile ? W * 1.25 : (920 * W) / 1440;
        const wheelStep = step(wheelR);
        const wheelCx = W * 0.5;
        const wheelCy = H * (isMobile ? 0.80 : 0.84) + wheelR;

        const scatterDesktop: [number, number, number][] = [
          [0.09, 0.50, -18],
          [0.21, 0.85, -11],
          [0.79, 0.84, 13],
          [0.37, 0.96, -7],
          [0.91, 0.48, 16],
          [0.63, 0.96, 8],
        ];
        const scatterMobile: [number, number, number][] = [
          [0.10, 0.62, -16],
          [0.46, 0.72, 10],
          [0.90, 0.62, 15],
          [0.22, 0.92, -12],
          [0.78, 0.92, 9],
          [0.50, 1.25, 0],
        ];

        for (let i = 0; i < WHEEL_CARDS.length; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;

          // Pose 1: Fan (cards 0..5)
          let fx = W * 0.5;
          let fy = H * 1.38;
          let fr = 0;
          let fo = 0;
          if (i < 6) {
            const ang = (i - 2.5) * fanStep;
            fx = fanCx + fanR * Math.sin(ang);
            fy = fanCy - fanR * Math.cos(ang);
            fr = (ang * 180) / Math.PI;
            fo = 1;
          }

          // Pose 2: Scatter
          let sx = W * 0.5;
          let sy = H * 1.35;
          let sr = 0;
          let so = 0;
          if (i < 6) {
            const sc = isMobile ? scatterMobile[i] : scatterDesktop[i];
            sx = sc[0] * W;
            sy = sc[1] * H;
            sr = sc[2];
            so = 1;
          }

          // Pose 3: Pile
          const px = W * 0.5 + ((i % 3) - 1) * cw * 0.08;
          const py = H * 0.62 + (((i * 7) % 5) - 2) * cw * 0.04;
          const pr = (i % 2 === 0 ? 1 : -1) * (3 + i * 1.2);
          const po = 1;

          // Pose 4: Wheel rotating right-to-left
          const rotOffset = -3.2 * wheelTurn;
          const rawSlot = ((i + rotOffset) % 12 + 12) % 12;
          const slot = rawSlot - 5.5;
          const wAng = slot * wheelStep;
          const wx = wheelCx + wheelR * Math.sin(wAng);
          const wy = wheelCy - wheelR * Math.cos(wAng);
          const wr = (wAng * 180) / Math.PI;
          const wo = Math.abs(wr) < 62 ? 1 : 0;

          // Blend sequentially
          let tx = lerp(fx, sx, scatterBlend);
          let ty = lerp(fy, sy, scatterBlend);
          let tr = lerp(fr, sr, scatterBlend);
          let to = lerp(fo, so, scatterBlend);

          tx = lerp(tx, px, pileBlend);
          ty = lerp(ty, py, pileBlend);
          tr = lerp(tr, pr, pileBlend);
          to = lerp(to, po, pileBlend);

          tx = lerp(tx, wx, wheelBlend);
          ty = lerp(ty, wy, wheelBlend);
          tr = lerp(tr, wr, wheelBlend);
          to = lerp(to, wo, wheelBlend);

          const ts = p > 0.66 ? lerp(1, 0.92, clamp((p - 0.66) / 0.14, 0, 1)) : 1;

          const w = 0.08 + (i % 4) * 0.01;
          const k = p < 0.002 ? 1 : 1 - Math.pow(1 - w, dt / 16.67);

          curPoses[i][0] += (tx - curPoses[i][0]) * k;
          curPoses[i][1] += (ty - curPoses[i][1]) * k;
          curPoses[i][2] += (tr - curPoses[i][2]) * k;
          curPoses[i][3] += (ts - curPoses[i][3]) * k;
          curPoses[i][4] += (to - curPoses[i][4]) * k;

          el.style.width = `${cw}px`;
          el.style.height = `${ch}px`;
          el.style.marginLeft = `${-cw / 2}px`;
          el.style.marginTop = `${-ch / 2}px`;
          el.style.opacity = curPoses[i][4].toFixed(3);
          el.style.transform = `translate3d(${curPoses[i][0].toFixed(1)}px, ${curPoses[i][1].toFixed(1)}px, 0) rotate(${curPoses[i][2].toFixed(2)}deg) scale(${curPoses[i][3].toFixed(3)})`;
        }

        // Expanding Center Window (Tidewell Sky Panel adaptation)
        const skyTarget = eInOut(clamp((p - 0.67) / 0.24, 0, 1));
        skyProgressCur += (skyTarget - skyProgressCur) * (1 - Math.pow(1 - 0.11, dt / 16.67));

        if (skyPanelRef.current && skyInnerRef.current) {
          const sp = skyProgressCur;
          if (sp <= 0.005) {
            skyPanelRef.current.style.opacity = "0";
            skyPanelRef.current.style.pointerEvents = "none";
          } else {
            const topInset = isMobile ? lerp(38, 0, sp) : lerp(34, 0, sp);
            const sideInset = isMobile ? lerp(20, 0, sp) : lerp(38, 0, sp);
            const botInset = isMobile ? lerp(42, 0, sp) : lerp(40, 0, sp);
            const radius = lerp(22, 0, sp);

            skyPanelRef.current.style.opacity = String(clamp(sp * 3, 0, 1));
            skyPanelRef.current.style.clipPath = `inset(${topInset}% ${sideInset}% ${botInset}% ${sideInset}% round ${radius}px)`;
            skyPanelRef.current.style.pointerEvents = sp > 0.65 ? "auto" : "none";
            skyInnerRef.current.style.transform = `scale(${lerp(1.12, 1, sp).toFixed(3)})`;
          }
        }

        // Switch fixed navbar to dark mode ONLY when inside the dark expanding window or dark manifesto
        const inDarkManifesto =
          manifestoEl && manifestoEl.getBoundingClientRect().top <= 80 && manifestoEl.getBoundingClientRect().bottom >= 80;
        const inDarkStoryWindow = p > 0.88 && rect.bottom > 80;
        document.body.classList.toggle("dark-nav", Boolean(inDarkStoryWindow || inDarkManifesto));
      }

      // Manifesto horizontal scroll
      if (manifestoEl && trackRef.current) {
        const mRect = manifestoEl.getBoundingClientRect();
        const mScrollable = Math.max(1, manifestoEl.offsetHeight - H);
        const mp = clamp(-mRect.top / mScrollable, 0, 1);
        const trackW = trackRef.current.scrollWidth;
        const startX = isMobile ? W * 0.08 : W * 0.06;
        const endX = -(trackW - W * 0.85);
        const tx = lerp(startX, Math.min(startX, endX), mp);
        trackRef.current.style.transform = `translate3d(${tx.toFixed(1)}px, -50%, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove("dark-nav");
    };
  }, []);

  return (
    <div className="w-full overflow-x-clip">
      {/* 1. TIDEWELL-INSPIRED SCROLL STORY (shorter & faster on mobile!) */}
      <section ref={storyRef} id="story" className="vx-story-section relative h-[320vh] md:h-[520vh] bg-[#FAF5EE]">
        {/* Hero Layer (scrolls away cleanly) */}
        <header
          ref={heroTextRef}
          className="pointer-events-none fixed inset-x-0 top-0 z-10 flex h-screen flex-col items-center justify-start pt-[26vh] sm:pt-[24vh] px-5 text-center"
        >
          {/* Pixel Icon Strip */}
          <div
            className={`mb-5 flex items-center justify-center gap-2.5 sm:gap-3.5 transition-all duration-700 ${
              introDone ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
            }`}
          >
            {PIXEL_ICONS.map((rows, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-black/10 bg-white/80 p-1.5 shadow-sm"
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <PixelIcon rows={rows} size={22} />
              </div>
            ))}
          </div>

          <h1 className="max-w-[11ch] sm:max-w-none text-[clamp(2.8rem,11vw,6.8rem)] font-bold leading-[0.94] tracking-[-0.04em] text-[#121214]">
            Ideas into{" "}
            <span className="font-editorial italic font-normal text-[#C8102E] tracking-[-0.01em]">Impact.</span>
          </h1>

          <p className="mt-4 max-w-md text-[15px] sm:text-[17px] leading-relaxed text-[#6E6562]">
            Social Media Management, Reels, UGC &amp; Graphic Design.{" "}
            <span className="text-[#111111] font-medium">{SITE.positioning}.</span>
          </p>

          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8102E]">
            Scroll to explore ↓
          </p>
        </header>

        {/* Pinned Stage */}
        <div className="vx-sticky-stage sticky top-0 h-[100svh] w-full overflow-hidden bg-[#FAF5EE]">
          {/* Subtle Editorial Watermark */}
          <div className="pointer-events-none select-none absolute inset-x-0 top-[10%] flex justify-center overflow-hidden opacity-[0.045]">
            <span className="whitespace-nowrap text-[20vw] font-black italic tracking-[-0.05em] text-[#C8102E]">
              VAYU
            </span>
          </div>

          {/* Process Block (Reveals during scatter & pile) */}
          <div
            ref={processRef}
            className="absolute left-1/2 top-[16%] sm:top-[19%] z-20 w-[92%] max-w-2xl text-center opacity-0"
          >
            <h2 className="text-[clamp(1.75rem,5.2vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111111]">
              <span className="text-[#8E837E]">From</span> idea{" "}
              <span className="inline-block h-[0.82em] w-[0.95em] translate-y-[0.08em] rounded-[0.18em] bg-[#C8102E] align-baseline shadow-md" />{" "}
              <span className="text-[#8E837E]">to</span> growth
              <br />
              built <span className="text-[#8E837E]">through</span> real strategy
            </h2>
            <p className="mt-3 text-[14px] sm:text-[16px] text-[#6E6562]">
              No recycled templates. Research-backed content systems made for mobile attention.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <Link
                href="/work"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#C8102E] px-6 text-[14px] font-semibold text-white shadow-lg transition-colors hover:bg-[#A80D18]"
              >
                View Real Work →
              </Link>
              <Link
                href="/services"
                className="inline-flex h-11 items-center rounded-full border border-black/15 bg-white px-5 text-[14px] font-medium text-[#111111] transition-colors hover:border-[#C8102E]"
              >
                Services
              </Link>
            </div>
          </div>

          {/* 12 Animated Cards Layer (100% Matched brand graphics!) */}
          <div ref={cardsContainerRef} className="pointer-events-none absolute inset-0 z-10">
            {WHEEL_CARDS.map((card, i) => {
              return (
                <div
                  key={i}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  className={`absolute left-0 top-0 overflow-hidden rounded-[18px] border border-white/40 opacity-0 shadow-[0_14px_34px_rgba(17,17,17,0.18)] will-change-transform ${TONE_CLASSES[card.tone]}`}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
                  <div className="relative flex h-full flex-col justify-between p-3.5 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] backdrop-blur-md">
                        {card.tag}
                      </span>
                      {card.stat && (
                        <span className="text-[10px] font-bold text-[#E8C9A9]">{card.stat}</span>
                      )}
                    </div>
                    <div>
                      <p className="text-[13px] sm:text-[15px] font-bold leading-tight tracking-[-0.02em]">
                        {card.title}
                      </p>
                      <p className="mt-0.5 text-[10px] sm:text-[11px] leading-snug text-white/80">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Expanding Center Showcase Window (Replaces Tidewell Sky Panel) */}
          <div
            ref={skyPanelRef}
            className="absolute inset-0 z-30 bg-[#141417] text-[#FAF5EE] opacity-0"
            style={{ clipPath: "inset(34% 38% 40% 38% round 22px)" }}
          >
            <div
              ref={skyInnerRef}
              className="relative flex h-full w-full flex-col justify-between p-6 pt-24 pb-9 sm:p-10 sm:pt-28 sm:pb-10"
              style={{
                background:
                  "radial-gradient(circle at 20% 20%, rgba(200,16,46,0.42), transparent 52%), radial-gradient(circle at 80% 80%, rgba(226,203,191,0.18), transparent 45%), #141417",
              }}
            >
              <div className="max-w-xl">
                <span className="inline-block rounded-full bg-[#C8102E] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                  Solo Founder · Worldwide
                </span>
                <h2 className="mt-4 text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.03] tracking-[-0.03em]">
                  <span className="text-[#9A98A0]">Not just</span> visuals.
                </h2>
              </div>

              {/* Center Glassmorphism Brand Showcase (Official VAYU createX PNG Logo) */}
              <div className="mx-auto my-4 w-full max-w-[440px] rounded-[28px] border border-white/25 bg-white/10 p-7 text-center shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl">
                <div className="mx-auto mb-5 flex h-24 w-52 items-center justify-center rounded-2xl border border-white/30 bg-[#FAF5EE]/95 px-4 shadow-lg">
                  <img
                    src="/images/vayu-logo.png"
                    alt="VAYU createX logo"
                    className="h-14 w-auto object-contain"
                  />
                </div>
                <p className="text-[18px] font-bold tracking-[-0.02em] text-white">
                  Ideas into <span className="italic text-[#E2CBBF]">Impact.</span>
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#E2CBBF]/85">
                  Social Media Management · Reels · UGC · Graphic Design
                </p>
                <Link
                  href="/work"
                  className="mt-5 inline-flex h-10 items-center gap-2 rounded-full border border-white/25 bg-white/15 px-5 text-[13px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#C8102E] hover:border-[#C8102E]"
                >
                  Explore Real Work →
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                <p className="text-[clamp(1.7rem,4.4vw,3.1rem)] font-bold leading-[1.03] tracking-[-0.03em]">
                  Real content <span className="text-[#9A98A0]">that</span> runs.
                </p>
                <a
                  href={whatsappUrl("Hi Vikram! I saw your website and want to talk about my brand's social media.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#FAF5EE] px-6 text-[14px] font-semibold text-[#111111] transition-colors hover:bg-[#C8102E] hover:text-white"
                >
                  Start a Conversation →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND BURGUNDY MANIFESTO HORIZONTAL SCROLL (shorter on mobile!) */}
      <section
        ref={manifestoRef}
        id="manifesto"
        className="vx-manifesto-section relative h-[155vh] md:h-[280vh] text-white"
        style={{ background: "linear-gradient(135deg, #2A0A10 0%, #4A0D18 50%, #1F090E 100%)" }}
      >
        <div className="vx-sticky-stage sticky top-0 h-[100svh] w-full overflow-hidden flex items-center">
          <div
            ref={trackRef}
            className="absolute left-0 top-1/2 flex items-center gap-5 sm:gap-8 whitespace-nowrap px-6 text-[clamp(2.2rem,5.5vw,4.8rem)] font-semibold tracking-[-0.035em] will-change-transform"
          >
            <span className="text-[#7E7F8A]">Designing</span>
            <span>content</span>
            <span className="inline-block -rotate-6 rounded-xl bg-[#C8102E] px-4 py-1.5 text-[0.38em] font-bold uppercase tracking-[0.08em] text-white shadow-lg">
              social media
            </span>
            <span>that</span>
            <span className="text-[#7E7F8A]">moves</span>
            <span className="italic text-[#E2CBBF]">people.</span>
            <span className="inline-block rotate-3 rounded-xl bg-[#FAF5EE] px-4 py-1.5 text-[0.38em] font-bold uppercase tracking-[0.08em] text-[#111111]">
              reels &amp; ugc
            </span>
            <span className="text-[#7E7F8A]">Built</span>
            <span>for</span>
            <span className="text-[#C8102E]">attention,</span>
            <span className="inline-block -rotate-3 rounded-xl bg-[#E2CBBF] px-4 py-1.5 text-[0.38em] font-bold uppercase tracking-[0.08em] text-[#111111]">
              worldwide
            </span>
            <span>consistency,</span>
            <span className="text-[#7E7F8A]">and</span>
            <span>real</span>
            <span className="italic text-white">growth.</span>
            <span className="w-[20vw] inline-block" />
          </div>
        </div>
      </section>

      {/* 3. CLEAN CONVERSION SECTION: CORE SERVICES */}
      <section className="bg-[#FAF5EE] py-20 md:py-28 px-5 md:px-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
                What We Do
              </p>
              <h2 className="mt-2 text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#111111]">
                Simple, focused social media execution.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex h-11 w-fit items-center gap-2 rounded-full border border-black/15 bg-white px-5 text-[14px] font-medium text-[#111111] transition-colors hover:border-[#C8102E] hover:text-[#C8102E]"
            >
              All Services →
            </Link>
          </div>

          {/* Mobile: single crisp Social Media Services button */}
          <div className="md:hidden">
            <Link
              href="/services"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C8102E] px-6 text-[15px] font-semibold text-white shadow-md transition-colors hover:bg-[#A80D18]"
            >
              Social Media Services →
            </Link>
          </div>

          {/* Desktop: full 4-card grid (unchanged) */}
          <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-6 shadow-[0_8px_24px_rgba(17,17,17,0.04)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold text-[#C8102E]">{svc.number}</span>
                    <span className="rounded-full bg-[#FAF5EE] px-2.5 py-0.5 text-[11px] font-medium text-[#6E6562]">
                      {svc.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[19px] font-bold tracking-[-0.02em] text-[#111111]">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#6E6562]">
                    {svc.shortDesc}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#C8102E] hover:underline"
                >
                  Discuss this →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REAL VIDEO POSTERS ORBIT / SHOWCASE STRIP */}
      <section className="bg-[#FAF5EE] pb-24 px-5 md:px-10">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
                Reels &amp; UGC
              </p>
              <h2 className="mt-2 text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-[-0.03em] text-[#111111]">
                Recent video <span className="italic text-[#C8102E]">edits.</span>
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex h-10 shrink-0 items-center rounded-full bg-[#111111] px-5 text-[13px] font-semibold text-white hover:bg-[#C8102E] transition-colors"
            >
              Watch All →
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
            {[SAMPLE_VIDEOS[2], SAMPLE_VIDEOS[5], SAMPLE_VIDEOS[8], SAMPLE_VIDEOS[0], SAMPLE_VIDEOS[3], SAMPLE_VIDEOS[9]].map((vid, idx) => (
              <Link
                key={vid.id}
                href="/work"
                className="group relative h-[320px] w-[195px] shrink-0 snap-start overflow-hidden rounded-[22px] border border-black/10 bg-[#2A0A10] shadow-[0_12px_28px_rgba(17,17,17,0.12)] transition-transform duration-300 hover:-translate-y-1.5"
                style={{ transform: `rotate(${idx % 2 === 0 ? -1.5 : 1.5}deg)` }}
              >
                <img
                  src={vid.poster}
                  alt={vid.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#C8102E]/90 text-white shadow-lg backdrop-blur-md">
                    ▶
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-[13px] font-bold leading-tight">{vid.title}</p>
                  <p className="text-[10px] text-white/75 truncate">{vid.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
