import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";

const BASE_URL = "https://vayucreatex.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/work",
    "/services",
    "/about",
    "/contact",
    "/blog",
    "/faq",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: route === "" || route === "/blog" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1.0 : route === "/work" || route === "/services" ? 0.9 : 0.8,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
