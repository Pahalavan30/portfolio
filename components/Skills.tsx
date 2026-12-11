"use client";

import { motion } from "framer-motion";
import { BarChart3, Code2, Database, Wrench } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { SKILL_GROUPS } from "@/lib/data";

const ICONS = {
  database: Database,
  chart: BarChart3,
  code: Code2,
  wrench: Wrench,
} as const;

const pillContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const pill = {
  hidden: { opacity: 0, y: 12, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          label="Skills"
          title="The toolkit I reach for."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {SKILL_GROUPS.map((group, i) => {
            const Icon = ICONS[group.icon];
            return (
              <Reveal key={group.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:border-accent/40 hover:shadow-glow-sm md:p-8">
                  <div className="mb-6 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-elevated text-accent transition-colors duration-300 group-hover:border-accent/40">
                      <Icon size={18} aria-hidden />
                    </span>
                    <h3 className="font-display text-lg font-medium text-fg">
                      {group.title}
                    </h3>
                  </div>
                  <motion.ul
                    variants={pillContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-60px" }}
                    className="flex flex-wrap gap-2.5"
                  >
                    {group.skills.map((skill) => (
                      <motion.li
                        key={skill}
                        variants={pill}
                        className="cursor-default rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-sm text-fg/85 transition-colors duration-200 hover:border-accent/50 hover:text-accent"
                      >
                        {skill}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
