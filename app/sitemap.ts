import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/mdx";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://portfolio-nu-amber-r5qsnaw7eh.vercel.app";
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: base,                      lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${base}/about`,           lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/projects`,        lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${base}/simulations`,     lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/blog`,            lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${base}/cv`,              lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`,         lastModified: now, changeFrequency: "yearly",  priority: 0.5 },
  ];

  const blogPosts: MetadataRoute.Sitemap = getAllPosts("blog").map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  const projects: MetadataRoute.Sitemap = getAllPosts("projects").map((post) => ({
    url: `${base}/projects/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticPages, ...blogPosts, ...projects];
}
