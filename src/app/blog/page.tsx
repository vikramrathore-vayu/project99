import React from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog";

export const metadata = {
  title: "Blog & Insights",
  description:
    "Practical guides on social media management, short-form Reels editing, UGC videos, and organic brand growth by VAYU createX.",
};

export default function BlogPage() {
  return (
    <div className="bg-[#FAF7F2] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <div className="mx-auto max-w-[1000px]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#C8102E]">
          Insights &amp; Articles
        </p>
        <h1 className="mt-3 text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#121214]">
          Notes on content that{" "}
          <span className="font-editorial italic text-[#C8102E] font-normal">converts.</span>
        </h1>
        <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#6A615D]">
          Honest, no-fluff breakdowns on social media management, Reels retention, UGC, and
          building real buyer trust online.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-[24px] border border-[#E5D4C8] bg-white p-7 md:p-9 shadow-[0_8px_24px_rgba(18,18,20,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#C8102E]"
            >
              <div className="flex flex-wrap items-center gap-3 text-[12px] font-semibold">
                <span className="rounded-full bg-[#FAF7F2] px-3 py-1 text-[#C8102E]">
                  {post.category}
                </span>
                <span className="text-[#6A615D]">{post.readTime}</span>
                <span className="text-[#9C969A]">· {post.date}</span>
              </div>
              <h2 className="mt-4 text-[22px] md:text-[28px] font-bold leading-snug tracking-[-0.02em] text-[#121214] group-hover:text-[#C8102E] transition-colors">
                {post.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#6A615D]">
                {post.excerpt}
              </p>
              <p className="mt-5 text-[13px] font-semibold text-[#C8102E]">
                Read Article →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
