"use client";

import { motion } from "framer-motion";
import { Brain, Code2, Database, GraduationCap } from "lucide-react";

const interests = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    text: "Building practical AI-powered solutions for real-world problems.",
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    text: "Creating modern, scalable applications from frontend to backend.",
  },
  {
    icon: Database,
    title: "Data & Systems",
    text: "Working with data, APIs, databases and intelligent systems.",
  },
];

export default function About() {
  return (
    <section id="about" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
              About Me
            </p>

            <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
              Building ideas into{" "}
              <span className="text-zinc-500">working products.</span>
            </h2>
          </motion.div>

          <div>
            <p className="text-lg leading-8 text-zinc-400">
              I'm Naveen, a B.Sc. Artificial Intelligence and Data Science
              student interested in building intelligent software products. I
              enjoy taking real-world problems, understanding the underlying
              system, and turning the idea into a usable technology solution.
            </p>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
              My current focus is on AI, full-stack development, data-driven
              applications, and learning how to build software that is useful,
              scalable and thoughtfully designed.
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
              <GraduationCap className="text-cyan-400" />
              <div>
                <p className="font-medium text-white">
                  B.Sc. Artificial Intelligence & Data Science
                </p>
                <p className="text-sm text-zinc-500">
                  Student • Building • Learning
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {interests.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:bg-white/[0.06]"
              >
                <Icon className="text-cyan-400" />

                <h3 className="mt-6 text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-zinc-500">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}