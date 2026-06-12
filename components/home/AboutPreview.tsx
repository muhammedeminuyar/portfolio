import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export function AboutPreview() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Gradient divider */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-20">
        <div
          className="h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(255,255,255,0.07), transparent)",
          }}
        />
      </div>

      {/* Subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(99,102,241,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <AnimatedSection>
          <p className="text-[11px] font-mono text-white/25 uppercase tracking-[0.22em] mb-7">
            About Me
          </p>

          <h2 className="text-2xl sm:text-3xl font-semibold text-white/85 leading-snug mb-5">
            Physics and software aren&apos;t two separate worlds.
          </h2>

          <p className="text-[15px] sm:text-base text-white/40 leading-relaxed mb-10 max-w-lg mx-auto">
            I&apos;m Muhammed Emin, a Physics Engineering student at Ankara University. I build
            computational tools, study quantum systems, and care deeply about making
            scientific ideas tangible through code.
          </p>

          <Link
            href="/about"
            className="group inline-flex items-center gap-2 text-sm font-medium text-white/40 hover:text-white/75 transition-colors"
          >
            Read full profile
            <ArrowRight
              size={13}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
