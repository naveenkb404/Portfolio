"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Award, ExternalLink, FileCheck2, X } from "lucide-react";
import { useState } from "react";
import { certifications } from "@/lib/data";
import type { Certification } from "@/lib/types";
import SectionHeader from "./ui/section-header";

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  return (
    <section id="certifications" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="05"
          eyebrow="Certifications"
          titleLead="Verified foundations &"
          titleMuted="continuous study."
          description="Structured coursework and technical credentials supporting core computer science and software engineering."
          accent="cyan"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {certifications.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="group flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-charcoal)] p-6 transition-all hover:border-[var(--border-cyan)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] tracking-widest text-[var(--accent-cyan)]">
                    {cert.index}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-lime)] transition-colors group-hover:border-[var(--border-lime)]">
                    <Award size={18} />
                  </div>
                </div>

                {/* Bespoke Credential Plate */}
                <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] p-4 atelier-grid">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    {cert.issuer}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs text-[var(--text-secondary)]">
                    {cert.focusArea}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-[var(--text-secondary)]">
                  <span>{cert.type}</span>
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {cert.completionDate ?? "Date editable"}
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[var(--accent-cyan)] transition hover:text-[var(--accent-lime)]"
                >
                  <FileCheck2 size={15} />
                  Inspect Credential
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Credential Inspection Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              className="w-full max-w-lg rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-charcoal)] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
                    {selectedCert.index} • {selectedCert.issuer}
                  </span>
                  <h3
                    id="cert-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]"
                  >
                    {selectedCert.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close credential preview"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-6 space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] p-5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--text-muted)]">Document</span>
                  <span className="text-right text-[var(--text-primary)]">
                    {selectedCert.documentLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--text-muted)]">Focus Area</span>
                  <span className="text-right text-[var(--text-primary)]">
                    {selectedCert.focusArea}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--text-muted)]">Completion Date</span>
                  <span className="text-right font-mono-tech text-xs text-[var(--text-secondary)]">
                    {selectedCert.completionDate ?? "Not yet added"}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                {selectedCert.verificationUrl ? (
                  <a
                    href={selectedCert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-lime)] px-4 py-2.5 text-xs font-semibold text-black transition hover:brightness-105"
                  >
                    Verify Credential
                    <ExternalLink size={14} />
                  </a>
                ) : (
                  <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {selectedCert.isEditableNote}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="rounded-xl border border-[var(--border-medium)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-surface)]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
