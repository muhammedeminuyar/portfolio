import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-24">
      {/* Section header */}
      <AnimatedSection>
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-[11px] font-mono text-[#6366f1] uppercase tracking-[0.18em] mb-2.5">
              Selected Work
            </p>
            <h2 className="text-2xl sm:text-[28px] font-semibold text-white leading-tight">
              Featured Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm text-white/30 hover:text-white/65 transition-colors duration-200"
          >
            All projects <ArrowRight size={13} />
          </Link>
        </div>
      </AnimatedSection>

      {/* Project cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {featured.map((project, i) => (
          <AnimatedSection key={project.id} delay={i * 0.09}>
            <article
              className="group h-full flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.025] overflow-hidden
                         hover:border-[#6366f1]/25 hover:bg-[#6366f1]/[0.03]
                         hover:-translate-y-1 transition-all duration-300 ease-out"
            >
              {/* Gradient image placeholder */}
              <div
                className="h-32 relative shrink-0 overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${project.gradient[0]}cc, ${project.gradient[1]}aa)`,
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
                    backgroundSize: "16px 16px",
                  }}
                />
                <div
                  className="absolute bottom-0 inset-x-0 h-12"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent, rgba(0,0,0,0.3))",
                  }}
                />
                <span className="absolute bottom-2.5 left-3 text-[10px] font-mono text-white/50 bg-black/20 px-1.5 py-0.5 rounded backdrop-blur-sm">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-5">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-[10px] font-mono text-white/20 tracking-widest">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight
                    size={13}
                    className="text-white/0 group-hover:text-[#6366f1]/60 transition-all duration-200"
                  />
                </div>

                <h3 className="text-[15px] font-medium text-white/80 group-hover:text-white transition-colors duration-200 mb-2.5 leading-snug flex-1">
                  {project.title}
                </h3>

                <p className="text-sm text-white/38 leading-relaxed line-clamp-2 mb-4">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 rounded-md text-white/30 border border-white/[0.07] bg-white/[0.03]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-3 border-t border-white/[0.05]">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] text-white/28 hover:text-white/55 transition-colors"
                    >
                      <GithubIcon size={11} /> GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] text-white/28 hover:text-white/55 transition-colors"
                    >
                      <ExternalLink size={11} /> Demo
                    </a>
                  )}
                  {project.slug && (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="ml-auto text-[11px] text-white/18 hover:text-white/42 transition-colors"
                    >
                      Detaylar →
                    </Link>
                  )}
                </div>
              </div>
            </article>
          </AnimatedSection>
        ))}
      </div>

      {/* Mobile: all projects link */}
      <AnimatedSection className="mt-8 sm:hidden text-center">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-white/35 hover:text-white/65 transition-colors"
        >
          All projects <ArrowRight size={13} />
        </Link>
      </AnimatedSection>
    </section>
  );
}
