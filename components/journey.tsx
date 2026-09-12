"use client";

import { motion } from "framer-motion";

const journey = [
  {
    label: "Education",
    title: "B.Sc. Artificial Intelligence & Data Science",
    description:
      "Building foundations across programming, data science, artificial intelligence and software development.",
  },
  {
    label: "Learning",
    title: "Expanding Technical Skills",
    description:
      "Learning modern frontend, backend, database, AI and development tools through hands-on work.",
  },
  {
    label: "Building",
    title: "Real-World Project Development",
    description:
      "Developing products such as RepairVerse AI, CultiRoot and SchemyBase around practical problems.",
  },
  {
    label: "Now",
    title: "AI + Full-Stack Development",
    description:
      "Focused on building intelligent applications and becoming a stronger software engineer.",
  },
];

export default function Journey() {
  return (
    <section id="journey" className="px-6 py-32">
      <div className="mx-auto max-w-4xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Journey
        </p>

        <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
          Learning by{" "}
          <span className="text-zinc-500">building.</span>
        </h2>

        <div className="relative mt-16 border-l border-white/10 pl-8">
          {journey.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative mb-12 last:mb-0"
            >
              <div className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-black bg-cyan-400" />

              <span className="text-sm text-cyan-400">
                {item.label}
              </span>

              <h3 className="mt-2 text-2xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-zinc-500">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}