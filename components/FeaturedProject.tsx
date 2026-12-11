"use client";

import { motion } from "framer-motion";
import { Landmark } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";
import { FEATURED_PROJECT } from "@/lib/data";

// Decorative before/after bar chart — bars grow in when scrolled into view.
const BARS = [
  { before: 42, after: 68 },
  { before: 55, after: 82 },
  { before: 35, after: 60 },
  { before: 62, after: 90 },
  { before: 48, after: 74 },
];

function ChartVisual() {
  return (
    <div className="relative flex h-full min-h-[300px] flex-col rounded-xl border border-line bg-base/60 p-5">
      {/* Mock window chrome */}
      <div className="mb-5 flex items-center gap-1.5" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="ml-3 text-[10px] uppercase tracking-[0.2em] text-muted">
          parking_before_after.ipynb
        </span>
      </div>

      <div className="flex flex-1 items-end justify-around gap-3 border-b border-line pb-1">
        {BARS.map((bar, i) => (
          <div key={i} className="flex h-full items-end gap-1.5">
            <motion.div
              className="chart-bar w-4 rounded-t-sm bg-white/15 md:w-5"
              style={{ "--h": `${bar.before}%` } as React.CSSProperties}
              initial={{ height: 0 }}
              whileInView={{ height: `${bar.before}%` }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.8,
                delay: 0.2 + i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
            <motion.div
              className="chart-bar w-4 rounded-t-sm bg-accent/80 md:w-5"
              style={{ "--h": `${bar.after}%` } as React.CSSProperties}
              initial={{ height: 0 }}
              whileInView={{ height: `${bar.after}%` }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.8,
                delay: 0.35 + i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-5 text-xs text-muted">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-sm bg-white/15" aria-hidden /> Before
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-sm bg-accent/80" aria-hidden /> After
          intervention
        </span>
      </div>
    </div>
  );
}

export default function FeaturedProject() {
  const p = FEATURED_PROJECT;
  return (
    <section id="projects" className="scroll-mt-24 pt-28 md:pt-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          label="Selected Work"
          title="Projects with a point."
        />

        <Reveal>
          <TiltCard maxTilt={1.5} glowSize={480}>
            <article className="group relative overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:border-accent/40 hover:shadow-glow-sm">
            {/* Top accent hairline */}
            <div
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
              aria-hidden
            />
            <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-2 lg:gap-14">
              <div className="flex flex-col">
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    <Landmark size={12} aria-hidden />
                    Featured · Capstone
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                    <span className="relative flex h-1.5 w-1.5" aria-hidden>
                      <span className="absolute h-full w-full animate-ping rounded-full bg-amber-300 opacity-60" />
                      <span className="relative h-1.5 w-1.5 rounded-full bg-amber-300" />
                    </span>
                    {p.status}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-medium tracking-tight text-fg md:text-4xl">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-accent">
                  {p.subtitle}
                </p>
                <p className="mt-5 leading-relaxed text-muted">
                  {p.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                  {p.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-fg/80"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <ChartVisual />
            </div>
            </article>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
