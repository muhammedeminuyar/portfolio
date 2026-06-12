import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPost, getAllPosts, formatDate } from "@/lib/mdx";
import { Badge } from "@/components/ui/Badge";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getPost("projects", slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

export async function generateStaticParams() {
  return getAllPosts("projects").map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getPost("projects", slug);
  if (!project) notFound();

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-28">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm text-[#737373] hover:text-[#e5e5e5] transition-colors mb-8"
      >
        <ArrowLeft size={14} /> Projelere dön
      </Link>

      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#e5e5e5] mb-3">
          {project.title}
        </h1>
        <p className="text-[#737373] text-lg mb-4">{project.description}</p>

        <div className="flex flex-wrap items-center gap-4 text-sm text-[#737373] mb-4">
          <span className="font-mono">{formatDate(project.date)}</span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> {project.readingTime}
          </span>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#6366f1] hover:text-[#818cf8] transition-colors"
            >
              <GithubIcon size={14} /> GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#6366f1] hover:text-[#818cf8] transition-colors"
            >
              <ExternalLink size={14} /> Demo
            </a>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="accent">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <div className="prose prose-invert prose-sm sm:prose-base max-w-none
        prose-headings:text-[#e5e5e5] prose-headings:font-semibold
        prose-p:text-[#a3a3a3] prose-p:leading-relaxed
        prose-a:text-[#6366f1] prose-a:no-underline hover:prose-a:underline
        prose-code:text-[#818cf8] prose-code:bg-[#1a1a1a] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
        prose-pre:bg-[#111111] prose-pre:border prose-pre:border-[#2a2a2a] prose-pre:rounded-xl
        prose-strong:text-[#e5e5e5]
        prose-blockquote:border-l-[#6366f1] prose-blockquote:text-[#737373]
        prose-hr:border-[#2a2a2a]">
        <MDXRemote source={project.content} />
      </div>
    </article>
  );
}
