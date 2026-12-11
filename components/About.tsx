"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, MapPin, Radar, Sparkles, TrendingUp } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const STATS = [
  { icon: GraduationCap, value: "Final Year", label: "Bachelor of CS, Deakin" },
  { icon: TrendingUp, value: "Data Science", label: "Major" },
  { icon: MapPin, value: "Melbourne", label: "VIC, Australia" },
  { icon: Radar, value: "Open", label: "To Internships" },
];

// Circular rotating text badge — the subtle animated element for this section.
function RotatingBadge() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="absolute -right-5 -top-5 hidden h-24 w-24 md:block" aria-hidden>
      <motion.svg
        viewBox="0 0 100 100"
        className="h-full w-full"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        <defs>
          <path
            id="badge-circle"
            d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
          />
        </defs>
        <text className="fill-muted text-[9.5px] uppercase tracking-[0.22em]">
          <textPath href="#badge-circle">
            open to work · data analyst · data scientist ·
          </textPath>
        </text>
      </motion.svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Sparkles size={18} className="text-accent" />
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" label="About" title="A data person who ships." />

        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
              <p>
                I&apos;m a Computer Science student at{" "}
                <span className="text-fg">Deakin University</span> specialising
                in Data Science, which means I spend most of my time asking
                questions of data and building the tools to answer them.
              </p>
              <p>
                For my capstone I worked as a data analyst on a project for{" "}
                <span className="text-fg">Infrastructure Victoria</span>,
                looking at how changes to streets (bike lanes, road
                reallocations, pedestrian upgrades) affect how Melbourne
                moves and parks.
              </p>
              <p>
                Outside the capstone, I build end-to-end projects with real
                Australian data: auditing $52 billion of government contracts,
                predicting Melbourne house prices with a live machine learning
                app, and mapping CBD foot traffic in Power BI. I care about the
                analysis and the story: every project ends with findings a
                non-technical reader can act on.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative">
              <RotatingBadge />
              <div className="grid grid-cols-2 gap-4">
                {STATS.map((stat) => (
                  <div
                    key={stat.value}
                    className="group rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:border-accent/40 hover:bg-elevated"
                  >
                    <stat.icon
                      size={20}
                      className="mb-4 text-accent transition-transform duration-300 group-hover:scale-110"
                      aria-hidden
                    />
                    <p className="font-display text-xl font-medium text-fg">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
