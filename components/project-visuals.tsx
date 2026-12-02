"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export function RepairVerseVisual() {
  const [step, setStep] = useState<0 | 1 | 2>(1);
  const stages = [
    { code: "01", label: "Issue Input", detail: "Device symptom & model context" },
    { code: "02", label: "Gemini Triage", detail: "AI root-cause & repairability check" },
    { code: "03", label: "Circular Path", detail: "Guided fix or local repair route" },
  ];

  return (
    <div className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] p-5 atelier-grid">
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent-lime)]">
          Diagnostic Pipeline // Interactive
        </span>
        <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
          GEMINI + SPRING BOOT
        </span>
      </div>

      <div className="my-5 grid gap-2.5">
        {stages.map((s, idx) => {
          const active = step === idx;
          return (
            <button
              key={s.code}
              type="button"
              onClick={() => setStep(idx as 0 | 1 | 2)}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                active
                  ? "border-[var(--border-lime)] bg-[var(--accent-lime-dim)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 hover:border-[var(--border-medium)]"
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono-tech text-xs font-semibold ${
                    active ? "text-[var(--accent-lime)]" : "text-[var(--text-muted)]"
                  }`}
                >
                  {s.code}
                </span>
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {s.label}
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    {s.detail}
                  </p>
                </div>
              </div>
              <span
                className={`h-2 w-2 rounded-full ${
                  active ? "bg-[var(--accent-lime)]" : "bg-white/15"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 font-mono-tech text-[11px] text-[var(--text-secondary)]">
        <span>Goal: Extend Hardware Lifespan</span>
        <span className="text-[var(--accent-lime)]">Circular Tech</span>
      </div>
    </div>
  );
}

export function CultiRootVisual() {
  const [activeLayer, setActiveLayer] = useState(0);
  const layers = [
    { name: "Next.js Interface", tag: "UI Layer", color: "border-white/20" },
    { name: "FastAPI + Redis", tag: "API & Cache", color: "border-[var(--border-cyan)]" },
    { name: "PostgreSQL + PostGIS", tag: "Spatial Store", color: "border-[var(--border-lime)]" },
    { name: "Docker Containers", tag: "Runtime", color: "border-white/15" },
  ];

  return (
    <div className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
          Infrastructure Stack // Layers
        </span>
        <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
          POSTGIS + DOCKER
        </span>
      </div>

      <div className="my-5 space-y-2">
        {layers.map((layer, idx) => {
          const selected = activeLayer === idx;
          return (
            <motion.button
              key={layer.name}
              type="button"
              onClick={() => setActiveLayer(idx)}
              whileHover={{ x: 4 }}
              className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left transition ${
                selected
                  ? "border-[var(--border-cyan)] bg-[var(--accent-cyan-dim)]"
                  : `${layer.color} bg-[var(--bg-surface)]/70`
              }`}
            >
              <span className="font-display text-sm font-medium text-[var(--text-primary)]">
                {layer.name}
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-cyan)]">
                {layer.tag}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 font-mono-tech text-[11px] text-[var(--text-secondary)]">
        <span>Multi-Domain Cultivation</span>
        <span className="text-[var(--accent-cyan)]">Spatial Ready</span>
      </div>
    </div>
  );
}

export function SchemyBaseVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent-lime)]">
          Eligibility Engine
        </span>
        <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
          GOVTECH // LLMs
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[
          { label: "Profile", sub: "Venture Data" },
          { label: "Gap Scan", sub: "LLM Analysis" },
          { label: "Roadmap", sub: "Funding Ready" },
        ].map((node, idx) => (
          <div
            key={node.label}
            className={`rounded-xl border p-3 ${
              idx === 1
                ? "border-[var(--border-lime)] bg-[var(--accent-lime-dim)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/80"
            }`}
          >
            <p className="font-display text-xs font-semibold text-[var(--text-primary)]">
              {node.label}
            </p>
            <p className="mt-1 font-mono-tech text-[10px] text-[var(--text-secondary)]">
              {node.sub}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PublicSpendVisual() {
  const cells = [
    false, false, true, false, false, false,
    false, false, false, false, true, false,
    false, true, false, false, false, false,
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] p-5">
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
          Spatial &amp; Temporal Scan
        </span>
        <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">
          ANOMALY RADAR
        </span>
      </div>

      <div className="mt-4 grid grid-cols-6 gap-1.5">
        {cells.map((isAnomaly, idx) => (
          <div
            key={idx}
            className={`flex h-8 items-center justify-center rounded-md border font-mono-tech text-[9px] ${
              isAnomaly
                ? "border-[var(--border-cyan)] bg-[var(--accent-cyan-dim)] text-[var(--accent-cyan)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 text-[var(--text-muted)]"
            }`}
          >
            {isAnomaly ? "SIG" : "•"}
          </div>
        ))}
      </div>
    </div>
  );
}
