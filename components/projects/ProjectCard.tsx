import Link from "next/link";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col h-full rounded-2xl border border-white/[0.07] bg-white/[0.025] overflow-hidden hover:border-[#6366f1]/25 hover:bg-[#6366f1]/[0.03] transition-all duration-300 hover:-translate-y-0.5">

      {/* ── Gradient image placeholder ─────────────────────────── */}
      <div
        className="h-40 relative shrink-0 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.gradient[0]}cc, ${project.gradient[1]}aa)`,
        }}
      >
        {/* Dot grid overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
        {/* Soft inner glow */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 60% 60% at 50% 40%, ${project.gradient[0]}44, transparent 70%)`,
          }}
        />
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 inset-x-0 h-16"
          style={{ background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.35))" }}
        />

        {/* Year — top right */}
        <span className="absolute top-3 right-3 text-[10px] font-mono text-white/50 bg-black/20 px-2 py-0.5 rounded-md backdrop-blur-sm">
          {project.year}
        </span>

        {/* Category + status — bottom left */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
          <span className="text-[10px] font-mono text-white/60 bg-black/25 px-2 py-0.5 rounded-md backdrop-blur-sm">
            {project.category}
          </span>
          {project.status === "in-progress" && (
            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-amber-300/80 bg-amber-900/25 px-2 py-0.5 rounded-md backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-amber-400 animate-pulse" />
              In Progress
            </span>
          )}
        </div>
      </div>

      {/* ── Content ────────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-5">

        {/* Title */}
        <h3 className="text-[15px] font-medium text-white/80 group-hover:text-white transition-colors duration-200 leading-snug mb-2.5">
          {project.slug ? (
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-white transition-colors"
            >
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>

        {/* Description */}
        <p className="text-[13px] text-white/38 leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tech pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="text-[11px] px-2 py-0.5 rounded-md text-white/30 border border-white/[0.07] bg-white/[0.03]"
            >
              {t}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="text-[11px] px-2 py-0.5 text-white/18">
              +{project.tech.length - 4}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 pt-3 border-t border-white/[0.05]">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] text-white/32 hover:text-white/62 transition-colors"
            >
              <GithubIcon size={12} />
              GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] text-white/32 hover:text-white/62 transition-colors"
            >
              <ExternalLink size={12} />
              Demo
            </a>
          )}
          {project.slug && (
            <Link
              href={`/projects/${project.slug}`}
              className="ml-auto inline-flex items-center gap-0.5 text-[12px] text-white/22 hover:text-white/48 transition-colors"
            >
              Detaylar
              <ArrowUpRight size={11} />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
