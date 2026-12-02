"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { profile } from "@/lib/data";
import HeroAtelierVisual from "./hero-atelier-visual";
import MagneticWrapper from "./ui/magnetic-button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pt-28 pb-20 sm:px-6 lg:pt-32"
    >
      {/* Subtle architectural background */}
      <div className="pointer-events-none absolute inset-0 atelier-grid opacity-60" />
      <div className="pointer-events-none absolute inset-0 atelier-grain" />
      <div className="pointer-events-none absolute -top-40 right-0 h-[420px] w-[420px] rounded-full bg-[var(--accent-cyan)]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-[var(--accent-lime)]/[0.05] blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          {/* Status / Positioning Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-medium)] bg-[var(--bg-surface)]/80 px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-lime)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-lime)]" />
            </span>
            <span className="font-mono-tech text-xs tracking-wide text-[var(--text-secondary)]">
              {profile.availability}
            </span>
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-mono-tech mb-4 text-xs uppercase tracking-[0.28em] text-[var(--accent-cyan)] sm:text-sm"
          >
            {profile.role} • {profile.education}
          </motion.p>

          {/* Oversized Expressive Display Typography */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="font-display font-extrabold tracking-tight text-[var(--text-primary)]"
            style={{
              fontSize: "clamp(2.85rem, 7.2vw, 5.75rem)",
              lineHeight: 0.96,
            }}
          >
            Hi, I&apos;m{" "}
            <span className="relative inline-block text-[var(--accent-lime)]">
              {profile.name}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-1 w-full bg-[var(--accent-lime)]/40"
              />
            </span>
            <span className="block text-[var(--text-muted)]">
              Digital Atelier.
            </span>
          </motion.h1>

          {/* Statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {profile.statement}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticWrapper>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-lime)] px-6 py-3.5 text-sm font-semibold text-black transition-all hover:brightness-105"
              >
                Explore Projects
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.2}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--bg-surface)]/80 px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-cyan)] hover:text-[var(--accent-cyan)]"
              >
                Contact Me
              </a>
            </MagneticWrapper>
          </motion.div>

          {/* Technical quick-index */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-6 font-mono-tech text-xs text-[var(--text-muted)]"
          >
            <span className="flex items-center gap-1.5 text-[var(--text-secondary)]">
              <Sparkles size={13} className="text-[var(--accent-lime)]" />
              4 Featured Builds
            </span>
            <span>RepairVerse AI</span>
            <span>CultiRoot</span>
            <span>SchemyBase</span>
            <span>PublicSpend AI</span>
          </motion.div>
        </div>

        {/* Interactive Visual Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2 }}
        >
          <HeroAtelierVisual />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-widest text-[var(--text-muted)] transition hover:border-[var(--border-lime)] hover:text-[var(--text-primary)]"
      >
        <span>Scroll</span>
        <ArrowDown size={13} />
      </motion.a>
    </section>
  );
}
