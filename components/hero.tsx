"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Available for opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Naveen.
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 text-2xl font-medium text-zinc-300 sm:text-3xl"
          >
            AI & Full-Stack Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-lg leading-8 text-zinc-400"
          >
            I build intelligent, practical software products that combine
            artificial intelligence, data, and modern full-stack technologies
            to solve real-world problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-medium text-black transition hover:scale-[1.02]"
            >
              View My Work
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-medium text-white backdrop-blur transition hover:bg-white/10"
            >
              Let's Connect
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 flex gap-4"
          >
            <a
              href="#"
              aria-label="GitHub"
              className="rounded-xl border border-white/10 bg-white/5 p-3 text-zinc-400 transition hover:text-white"
            >
              <Github size={20} />
            </a>

            <a
              href="#"
              aria-label="LinkedIn"
              className="rounded-xl border border-white/10 bg-white/5 p-3 text-zinc-400 transition hover:text-white"
            >
              <Linkedin size={20} />
            </a>
          </motion.div>
        </div>

        {/* AI visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative hidden h-[500px] lg:block"
        >
          <div className="absolute inset-10 rounded-full border border-white/10" />
          <div className="absolute inset-20 rounded-full border border-cyan-400/10" />
          <div className="absolute inset-32 rounded-full border border-emerald-400/10" />

          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/5 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
            <div className="flex h-full items-center justify-center">
              <span className="text-4xl font-bold text-white">AI</span>
            </div>
          </div>

          {[
            "top-12 left-1/2",
            "bottom-16 right-16",
            "top-1/2 left-8",
            "right-8 top-24",
            "bottom-20 left-24",
          ].map((position, index) => (
            <motion.div
              key={position}
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 3 + index,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`absolute ${position} h-4 w-4 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50`}
            />
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-500"
        aria-label="Scroll to about"
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}