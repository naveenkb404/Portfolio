"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">
          Featured Work
        </p>

        <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-4xl font-bold text-white sm:text-5xl">
            Projects built around{" "}
            <span className="text-zinc-500">real problems.</span>
          </h2>

          <p className="max-w-md text-zinc-500">
            A selection of AI, software and data-driven products I'm building
            and exploring.
          </p>
        </div>

        <div className="mt-16 space-y-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-cyan-400/20 sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-[100px_1fr_auto]">
                <span className="font-mono text-sm text-zinc-600">
                  {project.number}
                </span>

                <div>
                  <p className="text-sm text-cyan-400">
                    {project.category}
                  </p>

                  <h3 className="mt-2 text-3xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 max-w-2xl leading-7 text-zinc-500">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-start justify-between gap-5 lg:items-end">
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-500">
                    {project.status}
                  </span>

                  <button className="flex items-center gap-2 text-sm text-white transition group-hover:text-cyan-400">
                    Explore
                    <ArrowUpRight size={17} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}