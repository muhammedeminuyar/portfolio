"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Tag } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { PostMeta } from "@/lib/mdx";

interface Props {
  posts: PostMeta[];
  tags: string[];
}

export function BlogList({ posts, tags }: Props) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? posts.filter((p) => p.tags.includes(activeTag))
    : posts;

  function countForTag(tag: string) {
    return posts.filter((p) => p.tags.includes(tag)).length;
  }

  return (
    <div>
      {/* ── Tag filter ─────────────────────────────────────────── */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-14">
          <button
            onClick={() => setActiveTag(null)}
            className={`
              inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium
              border transition-all duration-200 select-none
              ${activeTag === null
                ? "border-[#6366f1]/35 bg-[#6366f1]/[0.1] text-[#818cf8]"
                : "border-white/[0.08] bg-white/[0.02] text-white/38 hover:text-white/62 hover:border-white/[0.13]"
              }
            `}
          >
            Tümü
            <span className={`text-[10px] font-mono tabular-nums ${activeTag === null ? "text-[#818cf8]/55" : "text-white/18"}`}>
              {posts.length}
            </span>
          </button>

          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className={`
                inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium
                border transition-all duration-200 select-none
                ${activeTag === tag
                  ? "border-[#6366f1]/35 bg-[#6366f1]/[0.1] text-[#818cf8]"
                  : "border-white/[0.08] bg-white/[0.02] text-white/38 hover:text-white/62 hover:border-white/[0.13]"
                }
              `}
            >
              {tag}
              <span className={`text-[10px] font-mono tabular-nums ${activeTag === tag ? "text-[#818cf8]/55" : "text-white/18"}`}>
                {countForTag(tag)}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* ── Post list ──────────────────────────────────────────── */}
      <div>
        {filtered.map((post, i) => (
          <div
            key={post.slug}
            className="group flex items-start gap-6 py-8 border-b border-white/[0.05] first:border-t first:border-t-white/[0.05] last:border-b-0 hover:bg-white/[0.01] -mx-4 px-4 rounded-lg transition-colors duration-200"
          >
            {/* Index */}
            <span className="hidden sm:block text-[11px] font-mono text-white/15 mt-1 w-6 shrink-0 tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <Link href={`/blog/${post.slug}`}>
                <h2 className="text-[17px] font-medium text-white/80 group-hover:text-white transition-colors duration-200 mb-1.5 leading-snug">
                  {post.title}
                </h2>
              </Link>
              <p className="text-sm text-white/38 mb-3.5 leading-relaxed line-clamp-2">
                {post.description}
              </p>

              {/* Meta row */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="text-[11px] font-mono text-white/25">
                  {formatDate(post.date)}
                </span>
                <span className="flex items-center gap-1 text-[11px] text-white/25">
                  <Clock size={10} />
                  {post.readingTime}
                </span>
                {post.tags.length > 0 && (
                  <span className="flex items-center gap-1.5 flex-wrap">
                    <Tag size={9} className="text-white/18" aria-hidden="true" />
                    {post.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                        aria-pressed={activeTag === tag}
                        className={`text-[11px] px-2 py-0.5 rounded-md border transition-all duration-150
                          ${activeTag === tag
                            ? "text-[#818cf8] border-[#6366f1]/30 bg-[#6366f1]/[0.08]"
                            : "text-white/25 border-white/[0.07] bg-white/[0.02] hover:text-white/45 hover:border-white/[0.12]"
                          }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </span>
                )}
              </div>
            </div>

            {/* Arrow */}
            <Link
              href={`/blog/${post.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className="mt-1 shrink-0 text-white/15 group-hover:text-white/40 group-hover:translate-x-0.5 transition-all duration-200"
            >
              <ArrowRight size={15} />
            </Link>
          </div>
        ))}
      </div>

      {/* ── Empty state ────────────────────────────────────────── */}
      {filtered.length === 0 && (
        <p className="text-center text-white/22 text-sm py-20 font-mono">
          &quot;{activeTag}&quot; etiketiyle eşleşen yazı bulunamadı.
        </p>
      )}
    </div>
  );
}
