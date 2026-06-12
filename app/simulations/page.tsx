import type { Metadata } from "next";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SimulationsTabs } from "@/components/simulations/SimulationsTabs";

export const metadata: Metadata = {
  title: "Fizik Simülasyonları",
  description:
    "Canvas API ile gerçek zamanlı fizik simülasyonları: çift sarkaç (kaotik sistem), N-cisim gravitasyonu ve dalga girişimi.",
};

export default function SimulationsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-32">
      <AnimatedSection>
        <p className="text-[11px] font-mono text-[#6366f1] uppercase tracking-[0.2em] mb-3">
          Physics Simulations
        </p>
        <h1
          className="font-semibold tracking-tight text-white leading-[1.08] mb-4"
          style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
        >
          Fizik Simülasyonları
        </h1>
        <p className="text-white/40 text-base sm:text-lg max-w-xl mb-12 leading-relaxed">
          Canvas API ile gerçek zamanlı fizik simülasyonları. Diferansiyel denklemler
          sayısal entegrasyon ile adım adım çözülür.
        </p>
      </AnimatedSection>

      <SimulationsTabs />
    </div>
  );
}
