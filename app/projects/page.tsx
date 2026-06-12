import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projeler",
  description:
    "Fizik simülasyonları, hesaplamalı araçlar, makine öğrenmesi ve web projeleri.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-32">

      {/* ── Başlık ─────────────────────────────────────────────── */}
      <AnimatedSection>
        <p className="text-[11px] font-mono text-[#6366f1] uppercase tracking-[0.2em] mb-3">
          Projects
        </p>
        <h1
          className="font-semibold tracking-tight text-white mb-4 leading-[1.08]"
          style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
        >
          Projeler
        </h1>
        <p className="text-white/40 text-base sm:text-lg max-w-2xl mb-16 leading-relaxed">
          Fizik simülasyonlarından web geliştirmeye, makine öğrenmesinden
          bilimsel Python araçlarına uzanan çalışmalarım.
        </p>
      </AnimatedSection>

      {/* ── Filtrelenebilir proje ızgarası ─────────────────────── */}
      <ProjectsGrid />

    </div>
  );
}
