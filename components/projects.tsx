"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ExternalLink, Layers } from "lucide-react";
import { useState } from "react";
import { projects } from "@/lib/data";
import type { Project } from "@/lib/types";
import {
  CultiRootVisual,
  PublicSpendVisual,
  RepairVerseVisual,
  SchemyBaseVisual,
} from "./project-visuals";
import { GitHubIcon } from "./ui/brand-icons";
import SectionHeader from "./ui/section-header";

function ProjectLinks({ project }: { project: Project }) {
  const hasAnyLink = Boolean(project.githubUrl || project.liveUrl);

  if (!hasAnyLink) {
    return (
      <span className="font-mono-tech inline-flex items-center gap-2 rounded-lg border border-dashed border-[var(--border-medium)] bg-[var(--bg-obsidian)]/60 px-3 py-1.5 text-[11px] text-[var(--text-muted)]">
        Repository &amp; live link configurable in lib/data.ts
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)]"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          GitHub
          <ArrowUpRight size={13} />
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-lime)] px-3.5 py-2 text-xs font-semibold text-black transition hover:brightness-105"
        >
          Live Demo
          <ExternalLink size={13} />
        </a>
      )}
    </div>
  );
}

function ProjectDeepDive({
  project,
  isOpen,
  onToggle,
}: {
  project: Project;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const accentText =
    project.accent === "lime"
      ? "text-[var(--accent-lime)]"
      : "text-[var(--accent-cyan)]";

  return (
    <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between text-left font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
      >
        <span className="flex items-center gap-2">
          <Layers size={14} className={accentText} />
          {isOpen ? "Hide Engineering Brief" : "Inspect Problem, Features & Role"}
        </span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-4 grid gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)]/80 p-4 sm:p-5">
              <div>
                <p className={`font-mono-tech text-[10px] uppercase tracking-[0.2em] ${accentText}`}>
                  Problem Solved
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.problemSolved}
                </p>
              </div>

              <div>
                <p className={`font-mono-tech text-[10px] uppercase tracking-[0.2em] ${accentText}`}>
                  Key Features
                </p>
                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {project.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${project.accent === "lime" ? "bg-[var(--accent-lime)]" : "bg-[var(--accent-cyan)]"}`} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-3 border-t border-[var(--border-subtle)] pt-3 sm:grid-cols-2">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Contribution
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {project.contribution}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    System Flow
                  </p>
                  <p className="mt-1 font-mono-tech text-xs text-[var(--text-primary)]">
                    {project.architectureNote}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Projects() {
  const [openId, setOpenId] = useState<string | null>("repairverse-ai");

  const [repairverse, cultiroot, schemybase, publicspend] = projects;

  const toggle = (id: string) =>
    setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="03"
          eyebrow="Featured Work"
          titleLead="Four distinct products built around"
          titleMuted="real-world systems."
          description="Each build has its own domain architecture, accent identity, and interactive system view."
          accent="cyan"
        />

        <div className="mt-14 space-y-10">
          {/* 01 — REPAIRVERSE AI: Flagship Split Editorial + Lime Top Edge */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-charcoal)] p-6 sm:p-8 lg:p-10"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--accent-lime)] via-[var(--accent-lime)]/40 to-transparent" />

            <div className="grid items-stretch gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-sm font-semibold text-[var(--accent-lime)]">
                        {repairverse.number}
                      </span>
                      <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                        {repairverse.category}
                      </span>
                    </div>
                    <span className="rounded-full border border-[var(--border-lime)] bg-[var(--accent-lime-dim)] px-3 py-1 font-mono-tech text-[11px] text-[var(--accent-lime)]">
                      {repairverse.status}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                    {repairverse.title}
                  </h3>

                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                    {repairverse.shortDescription}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {repairverse.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-xs text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <ProjectLinks project={repairverse} />
                  <ProjectDeepDive
                    project={repairverse}
                    isOpen={openId === repairverse.id}
                    onToggle={() => toggle(repairverse.id)}
                  />
                </div>
              </div>

              <RepairVerseVisual />
            </div>
          </motion.article>

          {/* 02 — CULTIROOT: Reversed Asymmetric Spatial Showcase */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-charcoal)] p-6 sm:p-8 lg:p-10"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[var(--accent-cyan)]/60 to-[var(--accent-cyan)]" />

            <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="order-2 lg:order-1">
                <CultiRootVisual />
              </div>

              <div className="order-1 flex flex-col justify-between lg:order-2">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-sm font-semibold text-[var(--accent-cyan)]">
                        {cultiroot.number}
                      </span>
                      <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                        {cultiroot.category}
                      </span>
                    </div>
                    <span className="rounded-full border border-[var(--border-cyan)] bg-[var(--accent-cyan-dim)] px-3 py-1 font-mono-tech text-[11px] text-[var(--accent-cyan)]">
                      {cultiroot.status}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                    {cultiroot.title}
                  </h3>

                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                    {cultiroot.shortDescription}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {cultiroot.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-xs text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7">
                  <ProjectLinks project={cultiroot} />
                  <ProjectDeepDive
                    project={cultiroot}
                    isOpen={openId === cultiroot.id}
                    onToggle={() => toggle(cultiroot.id)}
                  />
                </div>
              </div>
            </div>
          </motion.article>

          {/* 03 & 04 — SCHEMYBASE & PUBLICSPEND AI: Asymmetric 7/5 Staggered Dossier */}
          <div className="grid gap-8 lg:grid-cols-12">
            {/* 03 — SchemyBase (7 cols) */}
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-charcoal)] p-6 transition-colors hover:border-[var(--border-lime)] sm:p-8 lg:col-span-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech text-sm font-semibold text-[var(--accent-lime)]">
                      {schemybase.number}
                    </span>
                    <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                      {schemybase.category}
                    </span>
                  </div>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                    {schemybase.status}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {schemybase.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {schemybase.shortDescription}
                </p>

                <div className="mt-5">
                  <SchemyBaseVisual />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {schemybase.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <ProjectLinks project={schemybase} />
                <ProjectDeepDive
                  project={schemybase}
                  isOpen={openId === schemybase.id}
                  onToggle={() => toggle(schemybase.id)}
                />
              </div>
            </motion.article>

            {/* 04 — PublicSpend AI (5 cols) */}
            <motion.article
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/65 p-6 transition-colors hover:border-[var(--border-cyan)] sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech text-sm font-semibold text-[var(--accent-cyan)]">
                      {publicspend.number}
                    </span>
                    <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                      {publicspend.category}
                    </span>
                  </div>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                    {publicspend.status}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {publicspend.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {publicspend.shortDescription}
                </p>

                <div className="mt-5">
                  <PublicSpendVisual />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {publicspend.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] px-2.5 py-1 font-mono-tech text-xs text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <ProjectLinks project={publicspend} />
                <ProjectDeepDive
                  project={publicspend}
                  isOpen={openId === publicspend.id}
                  onToggle={() => toggle(publicspend.id)}
                />
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
