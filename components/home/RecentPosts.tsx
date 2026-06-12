import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { getAllPosts, formatDate } from "@/lib/mdx";

export function RecentPosts() {
  const posts = getAllPosts("blog").slice(0, 3);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-20 border-t border-[#2a2a2a]">
      <AnimatedSection>
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#e5e5e5] mb-1">Son Yazılar</h2>
            <p className="text-[#737373] text-sm">Teknik ve akademik blog yazıları</p>
          </div>
          <Link
            href="/blog"
            className="hidden sm:flex items-center gap-1 text-sm text-[#6366f1] hover:text-[#818cf8] transition-colors"
          >
            Tümünü gör <ArrowRight size={14} />
          </Link>
        </div>
      </AnimatedSection>

      <div className="divide-y divide-[#2a2a2a]">
        {posts.map((post, i) => (
          <AnimatedSection key={post.slug} delay={i * 0.08}>
            <Link href={`/blog/${post.slug}`} className="group py-5 block first:pt-0 last:pb-0">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-medium text-[#e5e5e5] group-hover:text-[#6366f1] transition-colors mb-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#737373] line-clamp-1 mb-2">
                    {post.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-mono text-[#737373]">
                      {formatDate(post.date)}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-[#737373]">
                      <Clock size={11} />
                      {post.readingTime}
                    </span>
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                </div>
                <ArrowRight
                  size={15}
                  className="mt-0.5 flex-shrink-0 text-[#737373] group-hover:text-[#6366f1] group-hover:translate-x-1 transition-all"
                />
              </div>
            </Link>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
