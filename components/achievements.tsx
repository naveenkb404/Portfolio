"use client";

import { motion } from "framer-motion";
import { Trophy, Rocket, Lightbulb } from "lucide-react";

const achievements = [
  {
    icon: Rocket,
    title: "Real-World Product Building",
    description:
      "Developing multiple software products around practical problems in repair, government schemes, cultivation and public spending.",
  },
  {
    icon: Lightbulb,
    title: "Hackathon Problem Solving",
    description:
      "Exploring hackathon problem statements and converting complex requirements into feasible software solutions.",
  },
  {
    icon: Trophy,
    title: "Continuous Technical Growth",
    description:
      "Continuously expanding skills across AI, full-stack development, databases and modern software engineering.",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Highlights
        </p>

        <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
          What I'm{" "}
          <span className="text-zinc-500">working toward.</span>
        </h2>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
              >
                <Icon className="text-emerald-400" />

                <h3 className="mt-7 text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-zinc-500">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}