import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { BlogList } from "@/components/blog/BlogList";
import { getAllPosts, getAllTags } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Blog",
  description: "Fizik, yazılım ve araştırma üzerine teknik blog yazıları.",
};

export default function BlogPage() {
  const posts = getAllPosts("blog");
  const tags = getAllTags("blog");

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-28 pb-32">

      {/* ── Başlık ─────────────────────────────────────────────── */}
      <AnimatedSection>
        <p className="text-[11px] font-mono text-[#6366f1] uppercase tracking-[0.2em] mb-3">
          Writing
        </p>
        <h1
          className="font-semibold tracking-tight text-white mb-4 leading-[1.08]"
          style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
        >
          Blog
        </h1>
        <p className="text-white/40 text-base sm:text-lg max-w-xl mb-14 leading-relaxed">
          Fizik, yazılım ve ikisinin kesiştiği konular üzerine düşünceler.
        </p>
      </AnimatedSection>

      {/* ── Filtrelenebilir yazı listesi ────────────────────────── */}
      <BlogList posts={posts} tags={tags} />

    </div>
  );
}
