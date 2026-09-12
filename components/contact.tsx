"use client";

import { FormEvent, useState } from "react";
import { Mail, Github, Linkedin, Send } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="px-6 py-32">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
            Contact
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white sm:text-6xl">
            Let's build something{" "}
            <span className="text-zinc-500">meaningful.</span>
          </h2>

          <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-500">
            I'm open to discussing projects, internships, hackathons,
            collaborations and interesting opportunities in AI and software
            development.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href="mailto:your-email@example.com"
              className="flex items-center gap-3 text-zinc-400 transition hover:text-white"
            >
              <Mail size={20} />
              your-email@example.com
            </a>

            <a
              href="#"
              className="flex items-center gap-3 text-zinc-400 transition hover:text-white"
            >
              <Github size={20} />
              GitHub
            </a>

            <a
              href="#"
              className="flex items-center gap-3 text-zinc-400 transition hover:text-white"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
        >
          <div className="grid gap-5">
            <input
              required
              placeholder="Your name"
              className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-cyan-400/40"
            />

            <input
              required
              type="email"
              placeholder="Your email"
              className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-cyan-400/40"
            />

            <input
              required
              placeholder="Subject"
              className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-cyan-400/40"
            />

            <textarea
              required
              rows={6}
              placeholder="Tell me about your idea..."
              className="resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-zinc-600 focus:border-cyan-400/40"
            />

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-medium text-black transition hover:bg-zinc-200"
            >
              {submitted ? "Message Ready" : "Send Message"}
              <Send size={17} />
            </button>

            {submitted && (
              <p className="text-center text-sm text-emerald-400">
                Thanks! Connect the form to an email API before using this in
                production.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}