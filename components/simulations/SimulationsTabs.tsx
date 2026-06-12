"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

const DoublePendulum = dynamic(
  () => import("@/components/simulations/DoublePendulum").then((m) => ({ default: m.DoublePendulum })),
  { ssr: false, loading: () => <CanvasPlaceholder /> },
);
const NBodySim = dynamic(
  () => import("@/components/simulations/NBodySim").then((m) => ({ default: m.NBodySim })),
  { ssr: false, loading: () => <CanvasPlaceholder /> },
);
const WaveInterference = dynamic(
  () => import("@/components/simulations/WaveInterference").then((m) => ({ default: m.WaveInterference })),
  { ssr: false, loading: () => <CanvasPlaceholder /> },
);

function CanvasPlaceholder() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="size-5 rounded-full border-2 border-[#6366f1]/30 border-t-[#6366f1] animate-spin" />
    </div>
  );
}

const tabs = [
  {
    id: "pendulum",
    labelFull: "Çift Sarkaç",
    component: DoublePendulum,
    desc: "Lagranjiyen mekaniği ile türetilen çift sarkaç sistemi kaotik davranış sergiler. Başlangıç koşullarındaki küçük farklar zaman içinde tamamen farklı yörüngelere yol açar — deterministik kaosun en güzel örneklerinden biri.",
    eq: [
      "α₁ = [−g(2m₁+m₂)sin θ₁ − m₂g sin(θ₁−2θ₂) − 2 sin δ · m₂(ω₂²L₂ + ω₁²L₁ cos δ)] / [L₁(2m₁+m₂−m₂ cos 2δ)]",
    ],
    controls: [
      "Animasyon otomatik başlar",
      "Yeniden başlatmak için 'Yeniden' düğmesine tıklayın",
      "Her başlatmada farklı başlangıç açısı",
    ],
  },
  {
    id: "nbody",
    labelFull: "N-Cisim Gravitasyonu",
    component: NBodySim,
    desc: "Newton kütlesel çekim yasasına göre 38 cismin tüm çift kombinasyonları için kuvvetler hesaplanır. Euler entegrasyonu ile konumlar güncellenir; yumuşatma parametresi yakın geçişlerdeki tekilliği önler.",
    eq: [
      "F_{ij} = G m_i m_j / (r_{ij}² + ε²)",
      "a_i = Σ_{j≠i} G m_j / r_{ij}² · r̂_{ij}",
    ],
    controls: [
      "Fare: çekme kuvveti uygula",
      "Tıkla: ağır cisim ekle (kara delik)",
      "'Çek / İt' düğmesiyle modu değiştir",
    ],
  },
  {
    id: "wave",
    labelFull: "Dalga Girişimi",
    component: WaveInterference,
    desc: "İki nokta kaynaktan yayılan dalgaların süperpozisyonu girişim deseni oluşturur. Kaynak konumu veya dalga boyuna göre yapıcı ve yıkıcı girişim bölgelerinin şekli anlık değişir.",
    eq: [
      "I(x,y) ∝ |A sin(k r₁ − ωt) + A sin(k r₂ − ωt)|²",
      "Yapıcı: |r₁ − r₂| = nλ",
      "Yıkıcı: |r₁ − r₂| = (n + ½)λ",
    ],
    controls: [
      "S1 ve S2 kaynaklarını mouse ile sürükle",
      "Dalga boyu kaydırıcıyla girişim desenini değiştir",
    ],
  },
] as const;

type TabId = (typeof tabs)[number]["id"];
const appleEase = [0.25, 0.46, 0.45, 0.94] as const;

export function SimulationsTabs() {
  const [active, setActive] = useState<TabId>("pendulum");
  const current = tabs.find((t) => t.id === active)!;
  const Sim = current.component;

  return (
    <>
      {/* Tab switcher */}
      <AnimatedSection delay={0.06}>
        <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Simülasyon seçimi">
          {tabs.map((tab) => {
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(tab.id)}
                className={`px-4 py-2 rounded-xl text-[12px] font-medium border transition-all duration-200 ${
                  isActive
                    ? "border-[#6366f1]/35 bg-[#6366f1]/[0.1] text-[#818cf8]"
                    : "border-white/[0.08] bg-white/[0.02] text-white/38 hover:text-white/65 hover:border-white/[0.14]"
                }`}
              >
                {tab.labelFull}
              </button>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Canvas */}
      <AnimatedSection delay={0.1}>
        <div
          role="tabpanel"
          aria-label={current.labelFull}
          className="relative overflow-hidden rounded-2xl border border-white/[0.07]"
          style={{ height: "clamp(320px, 55vh, 520px)", background: "#050505" }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: appleEase }}
            >
              <Sim />
            </motion.div>
          </AnimatePresence>
        </div>
      </AnimatedSection>

      {/* Info panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3, ease: appleEase }}
          className="mt-6 grid lg:grid-cols-5 gap-5"
        >
          <div className="lg:col-span-3 p-5 rounded-2xl border border-white/[0.06] bg-white/[0.015]">
            <p className="text-[11px] font-mono text-[#6366f1]/60 uppercase tracking-[0.18em] mb-2">
              Açıklama
            </p>
            <p className="text-[13px] text-white/45 leading-relaxed">{current.desc}</p>

            <p className="text-[11px] font-mono text-[#6366f1]/60 uppercase tracking-[0.18em] mt-5 mb-2">
              Denklemler
            </p>
            <div className="space-y-1.5">
              {current.eq.map((eq, i) => (
                <div
                  key={i}
                  className="px-3 py-2 rounded-lg text-[11px] font-mono text-[#a5b4fc]/70
                             bg-[#6366f1]/[0.05] border border-[#6366f1]/[0.1] leading-relaxed"
                >
                  {eq}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 p-5 rounded-2xl border border-white/[0.06] bg-white/[0.015]">
            <p className="text-[11px] font-mono text-[#6366f1]/60 uppercase tracking-[0.18em] mb-3">
              Etkileşim
            </p>
            <ul className="space-y-2">
              {current.controls.map((c, i) => (
                <li key={i} className="flex items-start gap-2 text-[12px] text-white/35 leading-snug">
                  <span className="mt-1.5 size-1 rounded-full bg-[#6366f1]/50 shrink-0" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-white/[0.05]">
              <p className="text-[11px] font-mono text-white/18 leading-relaxed">
                Tüm simülasyonlar tarayıcı içinde gerçek zamanlı çalışır.
                Sunucu veya GPU gerektirmez.
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  );
}
