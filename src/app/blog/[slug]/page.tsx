import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_POSTS } from "@/data/blog";
import { SITE, whatsappUrl } from "@/data/site";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: SITE.founder },
    publisher: {
      "@type": "Organization",
      name: SITE.brand,
      logo: { "@type": "ImageObject", url: "https://vayucreatex.in/images/vayu-logo.png" },
    },
  };

  return (
    <article className="bg-[#FAF7F2] pt-28 md:pt-36 pb-20 px-5 md:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="mx-auto max-w-[760px]">
        <Link
          href="/blog"
          className="text-[13px] font-semibold text-[#6A615D] hover:text-[#C8102E]"
        >
          ← Back to Blog
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-[12px] font-semibold">
          <span className="rounded-full bg-white border border-[#E5D4C8] px-3 py-1 text-[#C8102E]">
            {post.category}
          </span>
          <span className="text-[#6A615D]">{post.readTime}</span>
          <span className="text-[#9C969A]">· {post.date}</span>
        </div>
        <h1 className="mt-4 text-[clamp(2rem,4.5vw,3.3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#121214]">
          {post.title}
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-[#6A615D]">
          {post.excerpt}
        </p>

        <div className="mt-10 space-y-8 border-t border-[#E5D4C8] pt-8">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#121214]">
                {sec.heading}
              </h2>
              <p className="mt-2.5 text-[16px] leading-relaxed text-[#4A4440]">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#2A0A10] p-7 md:p-10 text-white">
          <h3 className="text-[22px] font-bold">Need help applying this to your brand?</h3>
          <p className="mt-2 text-[14px] text-[#E5D4C8]">
            Message {SITE.founder} directly on WhatsApp for a quick, honest audit.
          </p>
          <a
            href={whatsappUrl(`Hi Vikram! I read your article "${post.title}" and want to chat about my brand.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-11 items-center rounded-full bg-[#FAF7F2] px-6 text-[14px] font-bold text-[#121214] hover:bg-white transition-colors"
          >
            Chat on WhatsApp →
          </a>
        </div>
      </div>
    </article>
  );
}
