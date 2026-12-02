"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  titleLead: string;
  titleMuted: string;
  description?: string;
  accent?: "lime" | "cyan";
}

export default function SectionHeader({
  index,
  eyebrow,
  titleLead,
  titleMuted,
  description,
  accent = "lime",
}: SectionHeaderProps) {
  const accentColor =
    accent === "lime" ? "text-[var(--accent-lime)]" : "text-[var(--accent-cyan)]";
  const dotBg =
    accent === "lime" ? "bg-[var(--accent-lime)]" : "bg-[var(--accent-cyan)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-10 lg:flex-row lg:items-end"
    >
      <div className="max-w-3xl">
        <div className="mb-4 flex items-center gap-3">
          <span className="font-mono-tech text-xs tracking-widest text-[var(--text-muted)]">
            [{index}]
          </span>
          <span className={`h-1.5 w-1.5 rounded-full ${dotBg}`} />
          <span
            className={`font-mono-tech text-xs uppercase tracking-[0.26em] ${accentColor}`}
          >
            {eyebrow}
          </span>
        </div>

        <h2
          className="font-display font-bold tracking-tight text-[var(--text-primary)]"
          style={{ fontSize: "clamp(2rem, 4.4vw, 3.75rem)", lineHeight: 1.05 }}
        >
          {titleLead}{" "}
          <span className="text-[var(--text-muted)]">{titleMuted}</span>
        </h2>
      </div>

      {description && (
        <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
