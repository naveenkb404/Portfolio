"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { journeyMilestones } from "@/lib/data";
import SectionHeader from "./ui/section-header";

export default function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="04"
          eyebrow="Developer Journey"
          titleLead="Learning through"
          titleMuted="continuous building."
          description="From B.Sc. AI & Data Science foundations to full-stack and AI product engineering."
          accent="lime"
        />

        <div ref={containerRef} className="relative mt-16 pl-7 sm:pl-12">
          {/* Static background spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-px bg-[var(--border-subtle)] sm:left-4"
          />

          {/* Scroll-linked animated progress spine */}
          <motion.div
            aria-hidden="true"
            style={shouldReduceMotion ? undefined : { scaleY: lineScaleY }}
            className="absolute bottom-2 left-2.5 top-2 w-px origin-top bg-gradient-to-b from-[var(--accent-lime)] via-[var(--accent-cyan)] to-[var(--accent-lime)] sm:left-4"
          />

          <div className="space-y-8">
            {journeyMilestones.map((item, idx) => {
              const isLime = item.accent === "lime";
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute -left-[25px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--bg-obsidian)] sm:-left-[39px] ${
                      isLime ? "bg-[var(--accent-lime)]" : "bg-[var(--accent-cyan)]"
                    }`}
                  />

                  <div className="grid gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-charcoal)] p-6 transition-colors hover:border-[var(--border-medium)] sm:p-8 lg:grid-cols-[220px_1fr]">
                    <div className="flex flex-col justify-between border-b border-[var(--border-subtle)] pb-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                      <div>
                        <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                          STAGE // {item.index}
                        </span>
                        <p
                          className={`mt-2 font-display text-xl font-bold ${
                            isLime
                              ? "text-[var(--accent-lime)]"
                              : "text-[var(--accent-cyan)]"
                          }`}
                        >
                          {item.phase}
                        </p>
                      </div>
                      <span className="mt-3 inline-block font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                        {item.period}
                      </span>
                    </div>

                    <div className="flex flex-col justify-between">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {item.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-xs text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
