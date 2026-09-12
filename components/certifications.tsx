"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certificates = [
  {
    title: "Data Structures in C",
    issuer: "Coursera",
    type: "Course Certificate",
  },
  {
    title: "Java Foundation",
    issuer: "Oracle",
    type: "Java Learning / Certification",
  },
  {
    title: "Additional Technical Certification",
    issuer: "Udemy",
    type: "Course Certificate",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">
          Certifications
        </p>

        <h2 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
          Always{" "}
          <span className="text-zinc-500">learning.</span>
        </h2>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-7"
            >
              <div className="flex items-center justify-between">
                <Award className="text-cyan-400" />
                <ExternalLink size={17} className="text-zinc-600" />
              </div>

              <h3 className="mt-8 text-xl font-semibold text-white">
                {certificate.title}
              </h3>

              <p className="mt-2 text-zinc-400">
                {certificate.issuer}
              </p>

              <p className="mt-1 text-sm text-zinc-600">
                {certificate.type}
              </p>

              <button className="mt-6 text-sm text-cyan-400">
                View Certificate →
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}