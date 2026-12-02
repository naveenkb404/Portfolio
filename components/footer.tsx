"use client";

import { ArrowUp } from "lucide-react";
import { navigationLinks, profile } from "@/lib/data";
import MagneticWrapper from "./ui/magnetic-button";

export default function Footer() {
  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-charcoal)]/60 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 pb-10 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-medium)] bg-[var(--bg-surface)] font-display text-base font-bold text-[var(--text-primary)]">
                N<span className="text-[var(--accent-lime)]">.</span>
              </span>
              <div>
                <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {profile.fullName}
                </p>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {profile.role}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
              Digital Atelier — crafted with Next.js, TypeScript, Tailwind CSS,
              and Framer Motion.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono-tech text-xs text-[var(--text-secondary)] transition hover:text-[var(--accent-lime)]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <MagneticWrapper strength={0.25}>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-medium)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--text-primary)] transition hover:border-[var(--accent-lime)] hover:text-[var(--accent-lime)]"
            >
              <span>Top</span>
              <ArrowUp size={14} />
            </button>
          </MagneticWrapper>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 font-mono-tech text-[11px] text-[var(--text-muted)] sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
          <p>{profile.education}</p>
        </div>
      </div>
    </footer>
  );
}
