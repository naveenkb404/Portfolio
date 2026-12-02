"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigationLinks, profile } from "@/lib/data";
import MagneticWrapper from "./ui/magnetic-button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", ...navigationLinks.map((l) => l.href.slice(1))];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto max-w-7xl rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "border-[var(--border-medium)] bg-[var(--bg-obsidian)]/85 shadow-2xl shadow-black/50 backdrop-blur-xl"
            : "border-[var(--border-subtle)] bg-[var(--bg-obsidian)]/55 backdrop-blur-md"
        } px-4 py-3 sm:px-6`}
      >
        <div className="flex items-center justify-between gap-4">
          <a
            href="#home"
            className="group flex items-center gap-3 text-white focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-medium)] bg-[var(--bg-surface)] font-display text-sm font-bold tracking-tight text-[var(--text-primary)] transition-colors group-hover:border-[var(--accent-lime)]">
              N<span className="text-[var(--accent-lime)]">.</span>
            </span>
            <div className="hidden sm:block">
              <span className="block font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                {profile.name}
              </span>
              <span className="font-mono-tech block text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Digital Atelier
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {navigationLinks.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-[var(--accent-lime)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="font-mono-tech mr-1.5 text-[10px] text-[var(--text-muted)]">
                    {link.index}
                  </span>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-[var(--accent-lime)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <MagneticWrapper strength={0.2}>
              <a
                href="#contact"
                className="hidden rounded-xl bg-[var(--accent-lime)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black transition-transform hover:brightness-105 sm:inline-flex"
              >
                Let&apos;s Talk
              </a>
            </MagneticWrapper>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition hover:border-[var(--border-medium)] lg:hidden"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-4 pb-2 sm:grid-cols-3">
                {navigationLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 px-3 py-2.5 text-sm text-[var(--text-secondary)] transition hover:border-[var(--border-lime)] hover:text-[var(--text-primary)]"
                  >
                    <span className="font-mono-tech text-[10px] text-[var(--accent-lime)]">
                      {link.index}
                    </span>
                    <span>{link.label}</span>
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="col-span-2 flex items-center justify-center rounded-xl bg-[var(--accent-lime)] px-4 py-2.5 text-sm font-semibold text-black sm:col-span-3"
                >
                  Let&apos;s Talk
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
