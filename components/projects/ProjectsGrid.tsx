"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { CATEGORIES, projects as allProjects, type FilterId } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

const appleEase = [0.25, 0.46, 0.45, 0.94] as const;

function countByCategory(id: FilterId): number {
  if (id === "all") return allProjects.length;
  return allProjects.filter((p) => p.category === id).length;
}

export function ProjectsGrid() {
  const [active, setActive] = useState<FilterId>("all");

  const filtered =
    active === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === active);

  return (
    <div>
      {/* ── Filter tabs ───────────────────────────────────────── */}
      <div className="flex flex-wrap gap-2 mb-12">
        {CATEGORIES.map(({ id, label }) => {
          const isActive = active === id;
          const count = countByCategory(id);
          return (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`
                relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium
                border transition-all duration-200 select-none
                ${
                  isActive
                    ? "border-[#6366f1]/35 bg-[#6366f1]/[0.1] text-[#818cf8]"
                    : "border-white/[0.08] bg-white/[0.02] text-white/38 hover:text-white/62 hover:border-white/[0.13] hover:bg-white/[0.04]"
                }
              `}
            >
              {label}
              <span
                className={`text-[10px] font-mono tabular-nums ${
                  isActive ? "text-[#818cf8]/55" : "text-white/18"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Project grid ──────────────────────────────────────── */}
      <LayoutGroup>
        <motion.div
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22, ease: appleEase }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      {/* ── Empty state ───────────────────────────────────────── */}
      <AnimatePresence>
        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center text-white/22 text-sm py-20 font-mono"
          >
            Bu kategoride henüz proje yok.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
