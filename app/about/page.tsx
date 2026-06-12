import type { Metadata } from "next";
import {
  BookOpen,
  Activity,
  Code2,
  Cpu,
  Zap,
  Globe,
} from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Hakkımda",
  description:
    "Muhammed Emin Uyar — Ankara Üniversitesi Fizik Mühendisliği öğrencisi, yazılım geliştirici.",
};

/* ── Data ─────────────────────────────────────────────────────── */

const interests = [
  {
    Icon: BookOpen,
    label: "Fizik & Matematik",
    desc: "Kuantum mekaniği, istatistik fizik, lineer cebir ve diferansiyel denklemler.",
  },
  {
    Icon: Activity,
    label: "Sayısal Simülasyon",
    desc: "Fiziksel sistemlerin bilgisayar ortamında modellenmesi ve görselleştirilmesi.",
  },
  {
    Icon: Code2,
    label: "Yazılım Geliştirme",
    desc: "Bilimsel araçlar, web uygulamaları ve açık kaynak projeler.",
  },
  {
    Icon: Cpu,
    label: "Yapay Zeka",
    desc: "Makine öğrenmesi, veri analizi ve sinir ağlarının bilimsel uygulamaları.",
  },
  {
    Icon: Zap,
    label: "Teknoloji",
    desc: "Yeni diller, geliştirme araçları ve modern yazılım ekosistemini takip etmek.",
  },
  {
    Icon: Globe,
    label: "Açık Bilim",
    desc: "Açık kaynak yazılım, yeniden üretilebilir araştırma ve bilgi paylaşımı.",
  },
];

const techStack = [
  {
    category: "Programlama",
    items: [
      { name: "Python", color: "#4B8BBE" },
      { name: "TypeScript", color: "#3178C6" },
      { name: "C++", color: "#659AD2" },
      { name: "JavaScript", color: "#F7DF1E" },
      { name: "MATLAB", color: "#E16737" },
    ],
  },
  {
    category: "Bilimsel Python",
    items: [
      { name: "NumPy", color: "#4DABCF" },
      { name: "SciPy", color: "#8CAAE6" },
      { name: "Matplotlib", color: "#3A7EBF" },
      { name: "Jupyter", color: "#F37626" },
      { name: "LaTeX", color: "#41A141" },
    ],
  },
  {
    category: "Web & Çerçeveler",
    items: [
      { name: "Next.js", color: "#e5e5e5" },
      { name: "React", color: "#61DAFB" },
      { name: "Tailwind CSS", color: "#38BDF8" },
      { name: "Framer Motion", color: "#BB44FE" },
      { name: "Node.js", color: "#68A063" },
    ],
  },
  {
    category: "Araçlar & Ortam",
    items: [
      { name: "Git", color: "#F05032" },
      { name: "Linux", color: "#FCC624" },
      { name: "VS Code", color: "#007ACC" },
      { name: "Docker", color: "#2496ED" },
      { name: "GitHub", color: "#e5e5e5" },
    ],
  },
];

const timeline = [
  {
    type: "education" as const,
    year: "2025 — Günümüz",
    title: "Fizik Mühendisliği — Lisans (devam ediyor)",
    org: "Ankara Üniversitesi · Beklenen Mezuniyet: 2029",
    desc: "Teorik fizik, kuantum mekaniği, istatistik fizik ve sayısal analiz ağırlıklı müfredat.",
  },
  {
    type: "project" as const,
    year: "Eki 2025",
    title: "Yüklü Parçacık Yörünge Simülatörü",
    org: "Kişisel Proje · Python",
    desc: "Lorentz kuvveti altında yüklü parçacıkların 3D yörüngelerini RK4 yöntemiyle simüle eder.",
  },
  {
    type: "project" as const,
    year: "Ara 2025",
    title: "Kuantum Harmonik Osilatör Simülasyonu",
    org: "Kişisel Proje · Python",
    desc: "Dalga fonksiyonlarını Hermite polinomları ile hesaplayıp görselleştiren analiz aracı.",
  },
  {
    type: "project" as const,
    year: "Haz 2026",
    title: "Kişisel Portfolio Sitesi",
    org: "Next.js · TypeScript · MDX",
    desc: "Akademik çalışmaları ve projeleri sergilemek için tasarladığım bu site.",
  },
];

/* ── Helpers ──────────────────────────────────────────────────── */

function SectionLabel({ text }: { text: string }) {
  return (
    <p className="text-[11px] font-mono text-[#6366f1] uppercase tracking-[0.2em] mb-3">
      {text}
    </p>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xl sm:text-[22px] font-semibold text-white mb-10 leading-tight">
      {children}
    </h2>
  );
}

/* ── Page ─────────────────────────────────────────────────────── */

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-28 pb-32">

      {/* ── Sayfa başlığı ─────────────────────────────────────── */}
      <AnimatedSection>
        <SectionLabel text="About" />
        <h1
          className="font-semibold tracking-tight text-white mb-4 leading-[1.08]"
          style={{ fontSize: "clamp(2.4rem, 6vw, 3.5rem)" }}
        >
          Muhammed Emin Uyar
        </h1>
        <p className="text-white/45 text-base sm:text-lg max-w-xl mb-16 leading-relaxed">
          Fizik mühendisliği ve yazılımın kesiştiği noktada çalışan, Ankara
          Üniversitesi öğrencisi.
        </p>
      </AnimatedSection>

      {/* ── Bio + Hızlı bilgiler ──────────────────────────────── */}
      <div className="grid lg:grid-cols-5 gap-10 mb-24">
        <AnimatedSection className="lg:col-span-3 space-y-4 text-white/52 text-[15px] leading-[1.85]" delay={0.1}>
          <p>
            Ankara Üniversitesi Fizik Mühendisliği bölümünde okuyorum. Kuantum
            mekaniği, istatistiksel fizik ve hesaplamalı fizik başta olmak üzere
            teorik ve deneysel fiziğin kesiştiği konulara ilgi duyuyorum.
          </p>
          <p>
            Akademik çalışmalarımın yanı sıra yazılım geliştirmeyi ciddiye
            alıyorum. Fiziksel sistemlerin sayısal simülasyonlarını yazmak,
            veri analizi araçları geliştirmek ve bu süreçleri açık kaynak
            projeler aracılığıyla paylaşmak benim için güçlü bir motivasyon
            kaynağı.
          </p>
          <p>
            Yapay zeka ve modern teknolojilerin bilimsel araştırmayla nasıl
            kesiştiğini gözlemleyen ve deneyimleyen biri olarak bu alandaki
            gelişmeleri yakından takip ediyorum.
          </p>
        </AnimatedSection>

        <AnimatedSection className="lg:col-span-2" delay={0.2}>
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 space-y-5 h-full">
            {[
              { label: "Üniversite", value: "Ankara Üniversitesi" },
              { label: "Bölüm", value: "Fizik Mühendisliği" },
              { label: "Derece", value: "Lisans" },
              { label: "Konum", value: "Ankara, Türkiye" },
              { label: "E-posta", value: "muhammedemin.uyar0@gmail.com" },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-0.5">
                <span className="text-[10px] font-mono text-white/22 uppercase tracking-[0.2em]">
                  {label}
                </span>
                <span className="text-sm text-white/68 break-all">{value}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>

      {/* ── İlgi alanları ─────────────────────────────────────── */}
      <AnimatedSection className="mb-24" delay={0.1}>
        <SectionLabel text="İlgi Alanları" />
        <SectionHeading>Neler ilgimi çekiyor?</SectionHeading>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {interests.map(({ Icon, label, desc }) => (
            <div
              key={label}
              className="p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02]
                         hover:border-white/[0.1] hover:bg-white/[0.035]
                         transition-all duration-300 group"
            >
              <div className="size-9 rounded-xl bg-[#6366f1]/10 border border-[#6366f1]/15 flex items-center justify-center mb-4 group-hover:bg-[#6366f1]/18 transition-colors duration-300">
                <Icon size={16} className="text-[#818cf8]" />
              </div>
              <p className="text-[14px] font-medium text-white/78 mb-1.5">{label}</p>
              <p className="text-[13px] text-white/36 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ── Teknoloji yığını ──────────────────────────────────── */}
      <AnimatedSection className="mb-24" delay={0.1}>
        <SectionLabel text="Teknolojiler" />
        <SectionHeading>Kullandığım araçlar & diller</SectionHeading>

        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
          {techStack.map(({ category, items }) => (
            <div key={category}>
              <p className="text-[10px] font-mono text-white/22 uppercase tracking-[0.2em] mb-3.5">
                {category}
              </p>
              <div className="flex flex-wrap gap-2">
                {items.map(({ name, color }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg
                               border border-white/[0.07] bg-white/[0.03]
                               text-[13px] text-white/55
                               hover:text-white/82 hover:bg-white/[0.06] hover:border-white/[0.12]
                               transition-all duration-200 cursor-default select-none"
                  >
                    <span
                      className="size-2 rounded-full shrink-0"
                      style={{ backgroundColor: color, opacity: 0.85 }}
                    />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ── Zaman çizelgesi ───────────────────────────────────── */}
      <AnimatedSection delay={0.1}>
        <SectionLabel text="Geçmiş" />
        <SectionHeading>Eğitim & Projeler</SectionHeading>

        <div className="relative pl-8">
          {/* Dikey çizgi */}
          <div
            className="absolute left-[7px] top-1.5 bottom-1.5 w-px"
            style={{
              background:
                "linear-gradient(to bottom, #6366f1 0%, rgba(99,102,241,0.25) 70%, transparent 100%)",
            }}
          />

          <div className="space-y-5">
            {timeline.map((item, i) => (
              <AnimatedSection key={i} delay={0.12 + i * 0.09}>
                <div className="relative">
                  {/* Nokta */}
                  <span
                    className="absolute -left-[29px] top-[18px] size-3.5 rounded-full border-2 shrink-0"
                    style={
                      item.type === "education"
                        ? { borderColor: "#6366f1", backgroundColor: "rgba(99,102,241,0.25)" }
                        : { borderColor: "rgba(129,140,248,0.5)", backgroundColor: "rgba(129,140,248,0.12)" }
                    }
                  />

                  <div className="p-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-white/[0.09] transition-colors duration-200">
                    <div className="flex items-start justify-between gap-4 mb-1.5">
                      <h3 className="text-[15px] font-medium text-white/82 leading-snug">
                        {item.title}
                      </h3>
                      <span className="text-[11px] font-mono text-white/22 shrink-0 mt-0.5 whitespace-nowrap">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-[12px] font-mono text-[#6366f1]/60 mb-2">
                      {item.org}
                    </p>
                    <p className="text-[13px] text-white/38 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </AnimatedSection>

    </div>
  );
}
