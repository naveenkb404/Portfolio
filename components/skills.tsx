"use client";

import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Programming",
    skills: ["Java", "Python", "JavaScript", "TypeScript", "C"],
  },
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Spring Boot", "FastAPI", "REST APIs"],
  },
  {
    title: "AI & Data",
    skills: [
      "Artificial Intelligence",
      "Data Science",
      "Machine Learning",
      "Generative AI",
      "AI APIs",
    ],
  },
  {
    title: "Database",
    skills: ["PostgreSQL", "SQL", "PostGIS"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Docker", "VS Code", "Cursor", "OpenCode"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
          Skills
        </p>

        <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
          Tools I use to{" "}
          <span className="text-zinc-500">build.</span>
        </h2>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"
            >
              <h3 className="text-lg font-semibold text-white">
                {group.title}
              </h3>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-400 transition hover:border-cyan-400/30 hover:text-cyan-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}