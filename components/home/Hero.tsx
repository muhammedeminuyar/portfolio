"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, FileText } from "lucide-react";
import Link from "next/link";
import { StarField } from "@/components/ui/StarField";

/* Apple-like ease: smooth deceleration */
const appleEase = [0.25, 0.46, 0.45, 0.94] as [number, number, number, number];

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: appleEase },
  };
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#050505]">
      {/* Star field */}
      <StarField />

      {/* Indigo radial glow at top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 110% 65% at 50% -8%, rgba(99,102,241,0.14) 0%, transparent 58%)",
        }}
      />

      {/* Soft vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 40%, rgba(5,5,5,0.55) 100%)",
        }}
      />

      {/* Bottom fade — blends into body background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-48"
        style={{ background: "linear-gradient(to bottom, transparent, #0a0a0a)" }}
      />

      {/* ── Main content ────────────────────────────────────── */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 py-28">
        <div className="max-w-3xl w-full text-center">

          {/* Eyebrow badge */}
          <motion.div {...fadeUp(0)} className="flex justify-center mb-10">
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-mono text-white/45 tracking-wide"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                backdropFilter: "blur(10px)",
              }}
            >
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Ankara University · Physics Engineering
            </span>
          </motion.div>

          {/* Name — large, gradient on surname */}
          <motion.h1
            {...fadeUp(0.12)}
            className="font-semibold tracking-[-0.02em] leading-[1.07] mb-5"
            style={{ fontSize: "clamp(3.2rem, 10vw, 6.5rem)" }}
          >
            <span className="text-white">Muhammed Emin</span>
            <br />
            <span
              style={{
                background:
                  "linear-gradient(120deg, #d4d4d4 0%, #a5b4fc 45%, #6366f1 80%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Uyar
            </span>
          </motion.h1>

          {/* Slogan — monospace, muted, pipe separator */}
          <motion.div
            {...fadeUp(0.22)}
            className="flex items-center justify-center gap-2.5 mb-6 flex-wrap"
          >
            <span className="text-[11px] sm:text-xs font-mono text-white/32 uppercase tracking-[0.2em]">
              Physics Engineering Student
            </span>
            <span className="text-white/16 font-mono">|</span>
            <span className="text-[11px] sm:text-xs font-mono text-white/32 uppercase tracking-[0.2em]">
              Software &amp; Simulation Enthusiast
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p
            {...fadeUp(0.32)}
            className="max-w-md mx-auto text-white/48 text-base sm:text-[17px] leading-relaxed mb-11"
          >
            Building at the intersection of physics and code.
            Focused on quantum systems, computational modeling, and scientific open-source tools.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            {...fadeUp(0.42)}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            {/* Primary — Apple white button */}
            <Link
              href="/projects"
              className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0a0a0a] text-sm font-medium hover:bg-white/90 active:scale-[0.98] transition-all duration-200 w-full sm:w-auto"
            >
              View Projects
              <ArrowRight
                size={14}
                className="group-hover:translate-x-0.5 transition-transform duration-200"
              />
            </Link>

            {/* Secondary — Linear outline style */}
            <Link
              href="/cv"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-white/65 text-sm font-medium hover:text-white hover:bg-white/[0.06] active:scale-[0.98] transition-all duration-200 w-full sm:w-auto"
              style={{ border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <FileText size={14} />
              Curriculum Vitae
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="relative z-10 flex justify-center pb-8"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="text-white/18 hover:text-white/40 transition-colors cursor-default"
        >
          <ChevronDown size={19} />
        </motion.div>
      </motion.div>
    </section>
  );
}
