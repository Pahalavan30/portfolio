"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { CERTIFICATIONS } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="scroll-mt-24 pb-28 md:pb-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          label="Certifications"
          title="Signed, sealed, certified."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group flex h-full items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-accent/40"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-elevated text-accent transition-all duration-300 group-hover:rotate-[-8deg] group-hover:border-accent/40">
                  <Award size={18} aria-hidden />
                </span>
                <div>
                  <p className="font-display text-sm font-medium text-fg">
                    {cert.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">{cert.issuer}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
