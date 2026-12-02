"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Terminal } from "lucide-react";
import { useState } from "react";
import { skillCategories } from "@/lib/data";
import SectionHeader from "./ui/section-header";

export default function Skills() {
  const [selectedId, setSelectedId] = useState<string>(skillCategories[0].id);
  const [viewMode, setViewMode] = useState<"focus" | "matrix">("focus");

  const activeCategory =
    skillCategories.find((cat) => cat.id === selectedId) ?? skillCategories[0];

  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="02"
          eyebrow="Technical Capabilities"
          titleLead="Tools & architectures I use to"
          titleMuted="ship."
          description="Organized by engineering layer—explore each stack discipline and see where it powers real builds."
          accent="lime"
        />

        {/* View Mode Switcher */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono-tech text-xs text-[var(--text-muted)]">
            SELECT A DISCIPLINE OR SWITCH TO FULL MATRIX VIEW
          </p>

          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-charcoal)] p-1">
            <button
              type="button"
              onClick={() => setViewMode("focus")}
              className={`rounded-lg px-3.5 py-1.5 font-mono-tech text-xs transition ${
                viewMode === "focus"
                  ? "bg-[var(--accent-lime)] font-semibold text-black"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              Interactive Focus
            </button>
            <button
              type="button"
              onClick={() => setViewMode("matrix")}
              className={`rounded-lg px-3.5 py-1.5 font-mono-tech text-xs transition ${
                viewMode === "matrix"
                  ? "bg-[var(--accent-cyan)] font-semibold text-black"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              Full Matrix
            </button>
          </div>
        </div>

        {viewMode === "focus" ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-[340px_1fr]">
            {/* Category Selector Rail */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {skillCategories.map((cat) => {
                const isActive = cat.id === activeCategory.id;
                const accentBorder =
                  cat.accent === "lime"
                    ? "border-[var(--border-lime)] bg-[var(--accent-lime-dim)]"
                    : "border-[var(--border-cyan)] bg-[var(--accent-cyan-dim)]";
                const accentText =
                  cat.accent === "lime"
                    ? "text-[var(--accent-lime)]"
                    : "text-[var(--accent-cyan)]";

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedId(cat.id)}
                    className={`group flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left transition-all ${
                      isActive
                        ? accentBorder
                        : "border-[var(--border-subtle)] bg-[var(--bg-charcoal)] hover:border-[var(--border-medium)]"
                    }`}
                  >
                    <div>
                      <span
                        className={`font-mono-tech text-[10px] uppercase tracking-widest ${
                          isActive ? accentText : "text-[var(--text-muted)]"
                        }`}
                      >
                        LAYER {cat.index}
                      </span>
                      <p className="mt-0.5 font-display text-base font-semibold text-[var(--text-primary)]">
                        {cat.title}
                      </p>
                    </div>
                    <span className="font-mono-tech rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] px-2 py-1 text-[11px] text-[var(--text-secondary)]">
                      {cat.skills.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Category Stage */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="flex flex-col justify-between rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-charcoal)] p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                    <div>
                      <span
                        className={`font-mono-tech text-xs uppercase tracking-[0.22em] ${
                          activeCategory.accent === "lime"
                            ? "text-[var(--accent-lime)]"
                            : "text-[var(--accent-cyan)]"
                        }`}
                      >
                        Layer {activeCategory.index} // Capability Spec
                      </span>
                      <h3 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                        {activeCategory.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {activeCategory.subtitle}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                      <Terminal size={18} />
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {activeCategory.skills.map((skill, idx) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.04, duration: 0.25 }}
                        className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)]/80 p-4 transition-colors hover:border-[var(--border-medium)]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-base font-semibold text-[var(--text-primary)]">
                            {skill.name}
                          </span>
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              activeCategory.accent === "lime"
                                ? "bg-[var(--accent-lime)]"
                                : "bg-[var(--accent-cyan)]"
                            }`}
                          />
                        </div>

                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {skill.context}
                        </p>

                        {skill.usedInProjects && skill.usedInProjects.length > 0 && (
                          <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--border-subtle)] pt-2.5">
                            <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                              USED IN:
                            </span>
                            {skill.usedInProjects.map((proj) => (
                              <a
                                key={proj}
                                href="#projects"
                                className="inline-flex items-center gap-0.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--text-secondary)] transition hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
                              >
                                {proj}
                                <ArrowUpRight size={10} />
                              </a>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          /* Full Matrix View */
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.4 }}
                className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-charcoal)] p-6 transition-colors hover:border-[var(--border-medium)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono-tech text-xs ${
                        cat.accent === "lime"
                          ? "text-[var(--accent-lime)]"
                          : "text-[var(--accent-cyan)]"
                      }`}
                    >
                      [{cat.index}]
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {cat.skills.length} capabilities
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {cat.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill.name}
                        title={skill.context}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono-tech text-xs text-[var(--text-secondary)] transition hover:border-[var(--accent-lime)]/50 hover:text-[var(--text-primary)]"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
