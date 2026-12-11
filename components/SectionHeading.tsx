"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
};

// Editorial section header: numbered kicker + self-drawing hairline + big
// display title.
export default function SectionHeading({
  index,
  label,
  title,
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <div className="mb-5 flex items-center gap-4">
        <span className="font-display text-sm tracking-[0.25em] text-accent">
          {index}
        </span>
        <span className="text-xs font-medium uppercase tracking-[0.3em] text-muted">
          {label}
        </span>
        <motion.span
          className="h-px flex-1 origin-left bg-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden
        />
      </div>
      <h2 className="font-display text-3xl font-medium tracking-tight text-fg md:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}
