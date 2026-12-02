"use client";

import { motion } from "framer-motion";
import { Lightbulb, Rocket, Trophy } from "lucide-react";
import { achievements } from "@/lib/data";
import SectionHeader from "./ui/section-header";

const achievementIcons = [Rocket, Lightbulb, Trophy];

export default function Achievements() {
  return (
    <section id="achievements" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="06"
          eyebrow="Milestones & Highlights"
          titleLead="Momentum built through"
          titleMuted="execution."
          description="Practical product building, hackathon problem solving, and steady full-stack engineering growth."
          accent="lime"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {achievements.map((item, idx) => {
            const Icon = achievementIcons[idx] ?? Trophy;
            const isLime = item.accent === "lime";

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-charcoal)] p-7 transition-colors hover:border-[var(--border-medium)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      {item.index} // {item.category}
                    </span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isLime
                          ? "border-[var(--border-lime)] bg-[var(--accent-lime-dim)] text-[var(--accent-lime)]"
                          : "border-[var(--border-cyan)] bg-[var(--accent-cyan-dim)] text-[var(--accent-cyan)]"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Scope
                  </span>
                  <span
                    className={`font-mono-tech text-xs font-medium ${
                      isLime
                        ? "text-[var(--accent-lime)]"
                        : "text-[var(--accent-cyan)]"
                    }`}
                  >
                    {item.scope}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
