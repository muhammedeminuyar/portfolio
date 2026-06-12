"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const DoublePendulum = dynamic(
  () => import("@/components/simulations/DoublePendulum").then(m => ({ default: m.DoublePendulum })),
  { ssr: false, loading: () => <div className="w-full h-full bg-[#050505]" /> },
);

const simCards = [
  {
    id:    "nbody",
    label: "N-Cisim",
    title: "Gravitasyonel N-Cisim",
    desc:  "Newton cekim yasasiyla N parcacigin birbirine olan kuvvetleri hesaplanir. Fare ile etkilesim.",
    href:  "/simulations#nbody",
    accent:"#6366f1",
  },
  {
    id:    "wave",
    label: "Optik",
    title: "Dalga Girisimi",
    desc:  "Iki nokta kaynaktan yayilan dalgalarin superpozisyonu ile oluan yanici ve yikici girisim deseni.",
    href:  "/simulations#wave",
    accent:"#a5b4fc",
  },
] as const;

export function SimulationsPreview() {
  return (
    <section className="py-24 border-t border-white/[0.04]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        <AnimatedSection className="mb-12">
          <p className="text-[11px] font-mono text-[#6366f1] uppercase tracking-[0.2em] mb-3">
            Physics Simulations
          </p>
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <h2
              className="font-semibold tracking-tight text-white leading-[1.1]"
              style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)" }}
            >
              Gercek Zamanli Fizik
            </h2>
            <Link
              href="/simulations"
              className="group inline-flex items-center gap-1.5 text-[13px] font-mono
                         text-white/35 hover:text-[#818cf8] transition-colors shrink-0"
            >
              Tum simulasyonlar
              <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <p className="text-white/35 text-sm mt-3 max-w-lg leading-relaxed">
            Canvas API ile tarayici icerisinde calistirilabilen sayisal fizik simulasyonlari.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-4">

          {/* Double pendulum live canvas */}
          <AnimatedSection delay={0.06} className="lg:col-span-3">
            <Link href="/simulations" className="group block">
              <div
                className="relative overflow-hidden rounded-2xl border border-white/[0.07]
                            hover:border-[#6366f1]/25 transition-colors duration-300"
                style={{ height: "clamp(260px, 38vw, 400px)", background: "#050505" }}
              >
                <DoublePendulum />

                {/* Overlay label */}
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#050505] to-transparent">
                  <span className="text-[10px] font-mono text-[#6366f1]/60 uppercase tracking-[0.18em] block mb-1">
                    Kaotik Sistem
                  </span>
                  <p className="text-[14px] font-medium text-white/70 group-hover:text-white/90 transition-colors">
                    Cift Sarkac Simulasyonu
                  </p>
                  <p className="text-[12px] text-white/28 mt-0.5">
                    Lagranjiyen mekanigi &middot; RK4 entegrasyonu
                  </p>
                </div>
              </div>
            </Link>
          </AnimatedSection>

          {/* Static info cards for the other two */}
          <AnimatedSection delay={0.12} className="lg:col-span-2 flex flex-col gap-4">
            {simCards.map((card, i) => (
              <Link key={card.id} href="/simulations" className="group flex-1">
                <div
                  className="h-full p-5 rounded-2xl border border-white/[0.06] bg-white/[0.015]
                              hover:border-[#6366f1]/22 hover:bg-[#6366f1]/[0.03]
                              transition-all duration-200 flex flex-col"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <span
                    className="text-[10px] font-mono uppercase tracking-[0.18em] mb-2"
                    style={{ color: `${card.accent}99` }}
                  >
                    {card.label}
                  </span>
                  <p className="text-[14px] font-medium text-white/65 group-hover:text-white/85
                                 transition-colors mb-2 leading-snug">
                    {card.title}
                  </p>
                  <p className="text-[12px] text-white/30 leading-relaxed flex-1">
                    {card.desc}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1 text-[11px] font-mono
                                   text-white/20 group-hover:text-[#818cf8] transition-colors">
                    Simulasyonu ac
                    <ArrowRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}
