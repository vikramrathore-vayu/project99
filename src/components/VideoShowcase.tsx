"use client";

import React, { useEffect, useRef } from "react";

interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster?: string;
}

export function VideoShowcase({ videos }: { videos: VideoItem[] }) {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // Pause any video that leaves the viewport so audio never keeps playing in background
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLVideoElement;
          if (!entry.isIntersecting && !el.paused) {
            el.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    videoRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [videos]);

  // Only allow one video to play at a time
  const handlePlay = (activeIdx: number) => {
    videoRefs.current.forEach((el, idx) => {
      if (idx !== activeIdx && el && !el.paused) {
        el.pause();
      }
    });
  };

  return (
    <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {videos.map((vid, idx) => (
        <div
          key={vid.id}
          className="overflow-hidden rounded-[22px] border border-black/10 bg-white/90 p-3 shadow-[0_8px_24px_rgba(17,17,17,0.05)] backdrop-blur-md"
        >
          <video
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={vid.src}
            poster={vid.poster}
            controls
            preload="none"
            playsInline
            onPlay={() => handlePlay(idx)}
            className="aspect-[9/16] w-full rounded-2xl bg-[#2A0A10] object-cover"
          />
          <div className="px-2 pt-3 pb-1">
            <p className="text-[15px] font-bold text-[#111111]">{vid.title}</p>
            <p className="text-[12px] text-[#6E6562]">{vid.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
