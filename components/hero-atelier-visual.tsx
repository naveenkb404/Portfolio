"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useState } from "react";

type FocusMode = "ai" | "fullstack" | "data";

const modeDetails: Record<
  FocusMode,
  {
    label: string;
    code: string;
    primaryNode: string;
    orbitals: string[];
    metricLabel: string;
    metricValue: string;
  }
> = {
  ai: {
    label: "AI Systems",
    code: "MOD // 01",
    primaryNode: "AI",
    orbitals: ["Gemini API", "LLMs", "Anomaly Detection", "GenAI"],
    metricLabel: "Applied Focus",
    metricValue: "Intelligent Workflows",
  },
  fullstack: {
    label: "Full-Stack",
    code: "MOD // 02",
    primaryNode: "FS",
    orbitals: ["Next.js", "TypeScript", "Spring Boot", "FastAPI"],
    metricLabel: "Architecture",
    metricValue: "End-to-End Systems",
  },
  data: {
    label: "Data & Spatial",
    code: "MOD // 03",
    primaryNode: "DB",
    orbitals: ["PostgreSQL", "PostGIS", "Redis", "Analytics"],
    metricLabel: "Foundation",
    metricValue: "B.Sc. AI & Data Science",
  },
};

export default function HeroAtelierVisual() {
  const [mode, setMode] = useState<FocusMode>("ai");
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-150, 150], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(pointerX, [-150, 150], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set(e.clientX - (rect.left + rect.width / 2));
    pointerY.set(e.clientY - (rect.top + rect.height / 2));
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  const current = modeDetails[mode];

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex flex-col items-center justify-center"
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
        className="relative w-full max-w-[460px] rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-charcoal)]/90 p-5 shadow-2xl shadow-black/60 sm:p-6"
      >
        {/* Top instrument bar */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-lime)]" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              Atelier Matrix
            </span>
          </div>
          <span className="font-mono-tech text-[11px] text-[var(--accent-cyan)]">
            {current.code}
          </span>
        </div>

        {/* Interactive geometric core */}
        <div className="relative my-5 flex h-64 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] atelier-grid sm:h-72">
          {/* Concentric precision rings */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            className="absolute h-52 w-52 rounded-full border border-dashed border-white/10"
          />
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="absolute h-36 w-36 rounded-full border border-[var(--accent-cyan)]/25"
          />
          <div className="absolute h-24 w-24 rounded-full border border-[var(--accent-lime)]/30" />

          {/* Crosshair lines */}
          <div className="pointer-events-none absolute inset-x-6 top-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="pointer-events-none absolute inset-y-6 left-1/2 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

          {/* Central core */}
          <motion.div
            key={mode}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-[var(--border-lime)] bg-[var(--bg-surface)] shadow-lg shadow-[var(--accent-lime)]/10"
          >
            <span className="font-display text-2xl font-bold tracking-tight text-[var(--accent-lime)]">
              {current.primaryNode}
            </span>
            <span className="font-mono-tech text-[9px] uppercase tracking-widest text-[var(--text-muted)]">
              Active
            </span>
          </motion.div>

          {/* 4 Orbital capability badges */}
          {current.orbitals.map((item, idx) => {
            const positions = [
              "left-4 top-4",
              "right-4 top-4",
              "left-4 bottom-4",
              "right-4 bottom-4",
            ];
            return (
              <motion.div
                key={`${mode}-${item}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.3 }}
                className={`absolute ${positions[idx]} rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-2.5 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]`}
              >
                <span className="mr-1.5 text-[var(--accent-cyan)]">•</span>
                {item}
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Mode Switcher */}
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(modeDetails) as FocusMode[]).map((key) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                className={`rounded-xl border px-3 py-2 text-left transition-all ${
                  active
                    ? "border-[var(--border-lime)] bg-[var(--accent-lime-dim)] text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 text-[var(--text-secondary)] hover:border-[var(--border-medium)]"
                }`}
              >
                <span className="font-mono-tech block text-[9px] uppercase tracking-widest text-[var(--text-muted)]">
                  {modeDetails[key].code}
                </span>
                <span className="mt-0.5 block text-xs font-medium">
                  {modeDetails[key].label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Footer telemetry */}
        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
          <span className="font-mono-tech text-[var(--text-muted)]">
            {current.metricLabel}
          </span>
          <span className="font-medium text-[var(--text-primary)]">
            {current.metricValue}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
