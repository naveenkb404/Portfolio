"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { socialLinks } from "@/lib/data";
import { GitHubIcon, LinkedInIcon } from "./ui/brand-icons";
import MagneticWrapper from "./ui/magnetic-button";
import SectionHeader from "./ui/section-header";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) {
      next.subject = "Please add a short subject (at least 3 characters).";
    }
    if (message.trim().length < 10) {
      next.message = "Please write at least 10 characters about your idea.";
    }
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  }

  function renderIcon(id: "github" | "linkedin" | "email") {
    if (id === "github") return <GitHubIcon className="h-4 w-4" />;
    if (id === "linkedin") return <LinkedInIcon className="h-4 w-4" />;
    return <Mail size={16} />;
  }

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          titleLead="Let's build something"
          titleMuted="meaningful."
          description="Open to discussing AI & full-stack projects, internships, hackathons, and technical collaborations."
          accent="cyan"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Left Column: Collaboration Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="flex flex-col justify-between gap-8"
          >
            <div>
              <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                Have an interesting problem, an early-stage product idea, or an
                opportunity in AI and software engineering? Reach out directly
                or leave a note through the studio form.
              </p>

              <div className="mt-8 space-y-3">
                {socialLinks.map((link) => {
                  if (link.isConfigured && link.href) {
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        target={link.id === "email" ? undefined : "_blank"}
                        rel={
                          link.id === "email" ? undefined : "noopener noreferrer"
                        }
                        className="group flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-charcoal)] p-4 transition hover:border-[var(--border-lime)]"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-lime)]">
                            {renderIcon(link.id)}
                          </span>
                          <div>
                            <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                              {link.label}
                            </p>
                            <p className="font-mono-tech text-xs text-[var(--text-secondary)]">
                              {link.handle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={16}
                          className="text-[var(--text-muted)] transition group-hover:text-[var(--accent-lime)]"
                        />
                      </a>
                    );
                  }

                  return (
                    <div
                      key={link.id}
                      className="flex items-center justify-between rounded-2xl border border-dashed border-[var(--border-medium)] bg-[var(--bg-charcoal)]/60 p-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]">
                          {renderIcon(link.id)}
                        </span>
                        <div>
                          <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                            {link.label}
                          </p>
                          <p className="font-mono-tech text-xs text-[var(--text-muted)]">
                            {link.handle}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono-tech rounded-md border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] uppercase text-[var(--text-muted)]">
                        Editable
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-charcoal)] p-5">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent-lime)]">
                Response Note
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                To activate direct external links, add your verified email,
                GitHub, and LinkedIn URLs in{" "}
                <code className="font-mono-tech text-[var(--text-primary)]">
                  lib/data.ts
                </code>
                .
              </p>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-3xl border border-[var(--border-medium)] bg-[var(--bg-charcoal)] p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-cyan)]">
                Project / Inquiry Brief
              </span>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                VALIDATED FORM
              </span>
            </div>

            <div className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono-tech text-xs text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent-lime)]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono-tech text-xs text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent-lime)]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono-tech text-xs text-[var(--text-secondary)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Collaboration, internship, or project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent-lime)]"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono-tech text-xs text-[var(--text-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you're building or exploring..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-obsidian)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent-lime)]"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <MagneticWrapper>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-lime)] px-6 py-3 text-sm font-semibold text-black transition hover:brightness-105"
                  >
                    <span>Send Message</span>
                    <Send size={15} />
                  </button>
                </MagneticWrapper>

                {submitted && (
                  <div className="flex items-center gap-2 text-xs text-[var(--accent-lime)]">
                    <CheckCircle2 size={15} />
                    <span>
                      Validated! Connect an email API route before production
                      dispatch.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
