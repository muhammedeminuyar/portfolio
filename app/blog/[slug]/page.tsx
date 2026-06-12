import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { getPost, getAllPosts } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost("blog", slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export async function generateStaticParams() {
  return getAllPosts("blog").map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost("blog", slug);
  if (!post) notFound();

  return (
    <article className="max-w-2xl mx-auto px-4 sm:px-6 pt-24 pb-32">

      {/* Back link */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-[12px] font-mono text-white/28 hover:text-white/55 transition-colors mb-12"
      >
        <ArrowLeft size={12} />
        Blog
      </Link>

      {/* Article header */}
      <header className="mb-12 pb-10 border-b border-white/[0.06]">

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] px-2.5 py-0.5 rounded-full border border-[#6366f1]/25 bg-[#6366f1]/[0.07] text-[#818cf8]/75 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <h1
          className="font-semibold text-white leading-[1.12] mb-4 tracking-tight"
          style={{ fontSize: "clamp(1.75rem, 4vw, 2.4rem)" }}
        >
          {post.title}
        </h1>

        <p className="text-white/45 text-base sm:text-[17px] leading-relaxed mb-6">
          {post.description}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-5 text-[11px] font-mono text-white/25">
          <span className="flex items-center gap-1.5">
            <Calendar size={11} />
            {formatDate(post.date)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={11} />
            {post.readingTime}
          </span>
        </div>
      </header>

      {/* MDX Content */}
      <div
        className="
          prose prose-invert max-w-none
          prose-headings:text-white/88 prose-headings:font-semibold prose-headings:tracking-tight
          prose-h2:text-[1.25rem] prose-h2:mt-10 prose-h2:mb-4
          prose-h3:text-[1.05rem] prose-h3:mt-8 prose-h3:mb-3
          prose-p:text-white/52 prose-p:leading-[1.85] prose-p:text-[15px]
          prose-a:text-[#818cf8] prose-a:no-underline hover:prose-a:underline prose-a:underline-offset-2
          prose-strong:text-white/78 prose-strong:font-medium
          prose-em:text-white/55
          prose-code:text-[#a5b4fc] prose-code:bg-[#1e1e2e] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:text-[0.82em] prose-code:before:content-none prose-code:after:content-none prose-code:font-mono
          prose-pre:p-0 prose-pre:bg-transparent prose-pre:rounded-none prose-pre:border-none prose-pre:m-0
          prose-blockquote:border-l-[#6366f1] prose-blockquote:border-l-2 prose-blockquote:text-white/40 prose-blockquote:not-italic prose-blockquote:pl-5
          prose-hr:border-white/[0.06]
          prose-ul:text-white/50 prose-ol:text-white/50
          prose-li:text-[15px] prose-li:leading-relaxed
          prose-table:text-white/55 prose-th:text-white/70 prose-th:font-medium
          prose-thead:border-white/[0.08] prose-tbody:border-white/[0.05]
          prose-img:rounded-xl prose-img:border prose-img:border-white/[0.07]
        "
      >
        <MDXRemote
          source={post.content}
          options={{
            mdxOptions: {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              remarkPlugins: [remarkGfm as any],
              rehypePlugins: [
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                [rehypePrettyCode, { theme: "github-dark", keepBackground: false }] as any,
              ],
            },
          }}
        />
      </div>

      {/* Footer nav */}
      <div className="mt-16 pt-8 border-t border-white/[0.05]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-[12px] font-mono text-white/25 hover:text-white/50 transition-colors"
        >
          <ArrowLeft size={12} />
          Tüm yazılara dön
        </Link>
      </div>
    </article>
  );
}
