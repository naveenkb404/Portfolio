"use client";

import { motion } from "framer-motion";
import { Compass, Cpu, GraduationCap, Layers } from "lucide-react";
import { aboutPillars, profile } from "@/lib/data";
import SectionHeader from "./ui/section-header";

const pillarIcons = [Cpu, Layers, Compass];

export default function About() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          titleLead="Turning complex problems into"
          titleMuted="usable products."
          description="B.Sc. Artificial Intelligence & Data Science student focused on building practical, well-engineered software."
          accent="cyan"
        />

        {/* Asymmetric Editorial Story Grid */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Pull-quote + Education Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between gap-8 lg:col-span-5"
          >
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-charcoal)] p-7 sm:p-8">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent-lime)]">
                Engineering Philosophy
              </span>
              <blockquote
                className="mt-5 font-display font-semibold tracking-tight text-[var(--text-primary)]"
                style={{ fontSize: "clamp(1.35rem, 2.3vw, 1.85rem)", lineHeight: 1.25 }}
              >
                &ldquo;Understand the underlying system first—then craft
                software that makes intelligence feel effortless and useful.&rdquo;
              </blockquote>
              <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                Rather than treating AI as a standalone demo, I focus on
                integrating models, APIs, and structured data layers into
                reliable full-stack applications.
              </p>
            </div>

            <div className="flex items-start gap-4 rounded-2xl border border-[var(--border-medium)] bg-[var(--bg-surface)]/70 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-cyan)] bg-[var(--accent-cyan-dim)] text-[var(--accent-cyan)]">
                <GraduationCap size={20} />
              </div>
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Academic Track
                </span>
                <p className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
                  {profile.education}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Student • Building • Exploring AI & Full-Stack Systems
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right column: Narrative + Focus Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-between gap-8 lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              <p>
                I&apos;m <span className="font-semibold text-[var(--text-primary)]">{profile.name}</span>,
                an AI &amp; Full-Stack Developer pursuing a{" "}
                <span className="text-[var(--text-primary)]">{profile.education}</span>.
                I enjoy taking real-world challenges—whether in circular-economy
                device repair, multi-domain cultivation, government scheme
                discovery, or public expenditure transparency—and breaking them
                down into clear software architectures.
              </p>
              <p>
                My work sits at the intersection of artificial intelligence,
                modern web interfaces, and data-driven backends. From Next.js and
                TypeScript on the frontend to FastAPI, Spring Boot, PostgreSQL,
                and PostGIS on the server, I care about building products that
                are both technically sound and genuinely helpful to the people
                who use them.
              </p>
            </div>

            {/* 3 Asymmetric Focus Pillars */}
            <div className="grid gap-4 sm:grid-cols-3">
              {aboutPillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx] ?? Cpu;
                return (
                  <motion.div
                    key={pillar.index}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08, duration: 0.45 }}
                    className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-charcoal)] p-5 transition-colors hover:border-[var(--border-lime)]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                          {pillar.index}
                        </span>
                        <Icon
                          size={18}
                          className="text-[var(--accent-cyan)] transition-colors group-hover:text-[var(--accent-lime)]"
                        />
                      </div>

                      <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                        {pillar.title}
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-tech rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
