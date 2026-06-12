import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink, Award, GraduationCap, Code2, FolderGit2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "CV",
  description: "Muhammed Emin Uyar — Fizik Mühendisliği Öğrencisi ve Yazılım Geliştirici.",
};

const cvSkills = [
  {
    category: "Programlama Dilleri",
    items: [
      { name: "Python",     color: "#4B8BBE" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "C++",        color: "#659AD2" },
      { name: "JavaScript", color: "#F7DF1E" },
      { name: "MATLAB",     color: "#E16737" },
    ],
  },
  {
    category: "Bilimsel Python",
    items: [
      { name: "NumPy",      color: "#4DABCF" },
      { name: "SciPy",      color: "#8CAAE6" },
      { name: "Matplotlib", color: "#3A7EBF" },
      { name: "Pandas",     color: "#E70488" },
      { name: "Jupyter",    color: "#F37626" },
    ],
  },
  {
    category: "Web Geliştirme",
    items: [
      { name: "Next.js",       color: "#e5e5e5" },
      { name: "React",         color: "#61DAFB" },
      { name: "Tailwind CSS",  color: "#38BDF8" },
      { name: "Framer Motion", color: "#BB44FE" },
      { name: "Node.js",       color: "#68A063" },
    ],
  },
  {
    category: "Fizik Alanları",
    items: [
      { name: "Kuantum Mekaniği",     color: "#a5b4fc" },
      { name: "İstatistik Fizik",     color: "#a5b4fc" },
      { name: "Hesaplamalı Fizik",    color: "#a5b4fc" },
      { name: "Termodinamik",         color: "#a5b4fc" },
    ],
  },
  {
    category: "Araçlar & Ortam",
    items: [
      { name: "Git",    color: "#F05032" },
      { name: "Linux",  color: "#FCC624" },
      { name: "LaTeX",  color: "#41A141" },
      { name: "Docker", color: "#2496ED" },
      { name: "VS Code",color: "#007ACC" },
    ],
  },
];

function SectionHeader({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="size-7 rounded-lg bg-[#6366f1]/10 border border-[#6366f1]/15 flex items-center justify-center shrink-0">
        <Icon size={13} className="text-[#818cf8]" />
      </div>
      <span className="text-[11px] font-mono text-[#6366f1] uppercase tracking-[0.2em] shrink-0">
        {label}
      </span>
      <div className="h-px flex-1 bg-white/[0.06]" />
    </div>
  );
}

export default function CVPage() {
  const allProjects = projects;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 pb-32">

      {/* ── Header ─────────────────────────────────────────────── */}
      <AnimatedSection>
        <div className="flex items-start justify-between gap-6 mb-16 pb-12 border-b border-white/[0.06]">
          <div>
            <p className="text-[11px] font-mono text-[#6366f1] uppercase tracking-[0.2em] mb-3">
              Curriculum Vitae
            </p>
            <h1
              className="font-semibold tracking-tight text-white leading-[1.08] mb-2"
              style={{ fontSize: "clamp(1.9rem, 5vw, 2.8rem)" }}
            >
              Muhammed Emin Uyar
            </h1>
            <p className="text-white/40 text-[15px] mb-4">
              Fizik Mühendisliği Öğrencisi &middot; Yazılım Geliştirici
            </p>

            {/* Quick contact */}
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] font-mono text-white/28">
              <a href="mailto:muhammedemin.uyar0@gmail.com"
                 className="hover:text-white/52 transition-colors">
                muhammedemin.uyar0@gmail.com
              </a>
              <span className="text-white/10">·</span>
              <span>Ankara, Türkiye</span>
              <span className="text-white/10">·</span>
              <a href="https://github.com/muhammedeminuyar" target="_blank" rel="noopener noreferrer"
                 className="hover:text-white/52 transition-colors flex items-center gap-1">
                <GithubIcon size={11} />
                github.com/muhammedeminuyar
              </a>
            </div>
          </div>

          {/* PDF download */}
          <a
            href="/cv.pdf"
            download
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl
                       border border-white/[0.1] bg-white/[0.04] text-white/55 text-[12px] font-medium
                       hover:bg-white/[0.07] hover:text-white/78 hover:border-white/[0.16]
                       transition-all duration-200"
          >
            <Download size={13} />
            PDF İndir
          </a>
        </div>
      </AnimatedSection>

      {/* ── Education ──────────────────────────────────────────── */}
      <AnimatedSection delay={0.07}>
        <section className="mb-16">
          <SectionHeader icon={GraduationCap} label="Eğitim" />

          <div className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.025]">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <h3 className="text-[15px] font-medium text-white/82 leading-snug">
                  Lisans — Fizik Mühendisliği
                </h3>
                <p className="text-[13px] font-mono text-[#6366f1]/60 mt-0.5">
                  Ankara Üniversitesi
                </p>
              </div>
              <span className="text-[11px] font-mono text-white/22 shrink-0 whitespace-nowrap">
                2025 — Present
              </span>
            </div>
            <p className="text-[13px] text-white/38 leading-relaxed mb-4">
              Teorik fizik, kuantum mekaniği, istatistik fizik ve sayısal analiz
              ağırlıklı müfredat. Hesaplamalı fizik ve Python ile bilimsel programlama
              üzerine proje ve ödevler. Beklenen mezuniyet: 2029.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {["Kuantum Mekaniği", "İstatistik Fizik", "Sayısal Analiz",
                "Termodinamik", "Elektromanyetizma", "Klasik Mekanik"].map(c => (
                <span key={c}
                  className="text-[11px] px-2 py-0.5 rounded-md text-white/30 border border-white/[0.07] bg-white/[0.03]">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ── Technical Skills ───────────────────────────────────── */}
      <AnimatedSection delay={0.1}>
        <section className="mb-16">
          <SectionHeader icon={Code2} label="Teknik Beceriler" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {cvSkills.map(({ category, items }) => (
              <div key={category}>
                <p className="text-[10px] font-mono text-white/22 uppercase tracking-[0.2em] mb-3">
                  {category}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {items.map(({ name, color }) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg
                                 border border-white/[0.07] bg-white/[0.025]
                                 text-[12px] text-white/52
                                 hover:text-white/75 hover:bg-white/[0.05] hover:border-white/[0.11]
                                 transition-all duration-150 cursor-default"
                    >
                      <span
                        className="size-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: color, opacity: 0.8 }}
                      />
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* ── Projects ───────────────────────────────────────────── */}
      <AnimatedSection delay={0.13}>
        <section className="mb-16">
          <SectionHeader icon={FolderGit2} label="Projeler" />

          <div className="divide-y divide-white/[0.04]">
            {allProjects.map((project, i) => (
              <AnimatedSection key={project.id} delay={0.04 * i}>
                <div className="flex items-start gap-5 py-5 first:pt-0">
                  {/* Gradient indicator */}
                  <div
                    className="size-9 rounded-lg shrink-0 mt-0.5"
                    style={{
                      background: `linear-gradient(135deg, ${project.gradient[0]}80, ${project.gradient[1]}60)`,
                      border: `1px solid ${project.gradient[0]}30`,
                    }}
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="text-[14px] font-medium text-white/78 leading-snug">
                        {project.title}
                      </h3>
                      {project.status === "in-progress" && (
                        <span className="text-[10px] font-mono text-amber-400/70 bg-amber-900/20 border border-amber-700/20 px-1.5 py-0.5 rounded-md">
                          Devam Ediyor
                        </span>
                      )}
                    </div>
                    <p className="text-[12px] text-white/35 leading-relaxed mb-2.5">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 5).map(t => (
                        <span key={t}
                          className="text-[11px] px-2 py-0.5 rounded-md text-white/28 border border-white/[0.06] bg-white/[0.02]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0 text-right flex flex-col items-end gap-1.5">
                    <span className="text-[11px] font-mono text-white/18">{project.year}</span>
                    <span className="text-[10px] font-mono text-[#6366f1]/45">{project.category}</span>
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer"
                         className="inline-flex items-center gap-1 text-[11px] text-white/20 hover:text-white/45 transition-colors">
                        <GithubIcon size={10} />
                        GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer"
                         className="inline-flex items-center gap-1 text-[11px] text-white/20 hover:text-white/45 transition-colors">
                        <ExternalLink size={10} />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* ── Certifications ─────────────────────────────────────── */}
      <AnimatedSection delay={0.16}>
        <section>
          <SectionHeader icon={Award} label="Sertifikalar" />

          <div className="flex flex-col items-center justify-center py-12
                          border border-dashed border-white/[0.06] rounded-2xl">
            <div className="size-10 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center mb-3">
              <Award size={17} className="text-white/15" />
            </div>
            <p className="text-[13px] text-white/22 font-mono">Henüz sertifika eklenmedi</p>
            <p className="text-[11px] text-white/12 mt-1">İleride buraya eklenecek</p>
          </div>
        </section>
      </AnimatedSection>

      {/* ── Footer note ────────────────────────────────────────── */}
      <AnimatedSection delay={0.2}>
        <div className="mt-20 pt-8 border-t border-white/[0.05] flex items-center justify-between gap-4">
          <p className="text-[11px] font-mono text-white/15">
            Son güncelleme: Haziran 2026
          </p>
          <Link href="/contact"
                className="text-[11px] font-mono text-white/22 hover:text-white/48 transition-colors">
            İletişime Geç
          </Link>
        </div>
      </AnimatedSection>

    </div>
  );
}
