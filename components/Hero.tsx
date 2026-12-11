"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowDown, ChevronDown } from "lucide-react";
import TypeCycle from "./TypeCycle";
import Magnetic from "./Magnetic";
import { ROLES } from "@/lib/data";

// The staggered entrance is pure CSS (.hero-item + animation-delay) so the
// first screen renders even if JS animation frames stall. Framer Motion is
// only used here for the cursor spotlight, which is a pure enhancement.
export default function Hero() {
  const reduceMotion = useReducedMotion();

  // Cursor-following spotlight, smoothed with springs so it trails gently.
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const spotX = useSpring(mouseX, { stiffness: 120, damping: 25 });
  const spotY = useSpring(mouseY, { stiffness: 120, damping: 25 });
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${spotX}px ${spotY}px, rgba(45,212,191,0.08), transparent 70%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <section
      id="top"
      onMouseMove={reduceMotion ? undefined : handleMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Faint blueprint grid, masked so it fades toward the edges */}
      <div
        aria-hidden
        className="absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]"
      />

      {/* Slow-drifting colour glows for depth — pre-blurred radial gradients,
          drifted with CSS keyframes (compositor-driven) */}
      <div
        aria-hidden
        className="absolute -right-64 top-[-20%] h-[720px] w-[720px] rounded-full [background:radial-gradient(closest-side,rgba(45,212,191,0.13),transparent_70%)] [animation:drift-a_18s_ease-in-out_infinite]"
      />
      <div
        aria-hidden
        className="absolute -left-72 bottom-[-25%] h-[640px] w-[640px] rounded-full [background:radial-gradient(closest-side,rgba(19,78,74,0.35),transparent_70%)] [animation:drift-b_22s_ease-in-out_infinite]"
      />

      {/* Cursor spotlight */}
      {!reduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />
      )}

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 pt-32">
        <div
          className="hero-item mb-8 flex items-center gap-3"
          style={{ animationDelay: "calc(var(--intro) + 0.15s)" }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <p className="text-sm text-muted">
            Hi, I&apos;m Lavan. Open to internships in Melbourne, AU
          </p>
        </div>

        {/* Each line rises out of an overflow-hidden mask — the padding/margin
            pair keeps descenders (the p in Kandeepan) from being clipped */}
        <h1 className="font-display text-[13vw] font-medium leading-[0.98] tracking-tight sm:text-7xl md:text-8xl">
          <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
            <span
              className="hero-line block"
              style={{ animationDelay: "calc(var(--intro) + 0.25s)" }}
            >
              Pahalavan
            </span>
          </span>
          <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
            <span
              className="hero-line block"
              style={{ animationDelay: "calc(var(--intro) + 0.4s)" }}
            >
              <span className="text-stroke">Kandeepan</span>
              <span className="text-accent">.</span>
            </span>
          </span>
        </h1>

        <p
          className="hero-item mt-8 font-display text-xl text-muted md:text-2xl"
          style={{ animationDelay: "calc(var(--intro) + 0.6s)" }}
        >
          <TypeCycle words={ROLES} />
        </p>

        <p
          className="hero-item mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          style={{ animationDelay: "calc(var(--intro) + 0.72s)" }}
        >
          Final-year Computer Science (Data Science) student at Deakin
          University. I turn messy real-world data into clear answers, and
          I&apos;m looking for a{" "}
          <span className="text-fg">data analytics internship</span> in
          Melbourne.
        </p>

        <div
          className="hero-item mt-10 flex flex-wrap gap-4"
          style={{ animationDelay: "calc(var(--intro) + 0.84s)" }}
        >
          <Magnetic>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-base transition-all duration-200 hover:bg-accent-bright hover:shadow-glow"
            >
              View My Work
              <ArrowDown size={16} aria-hidden />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-line px-7 py-3.5 text-sm font-semibold text-fg transition-all duration-200 hover:border-accent/60 hover:text-accent"
            >
              Get In Touch
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="scroll-cue absolute bottom-8 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-accent"
      >
        <span className="scroll-cue-bob flex flex-col items-center gap-1">
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown size={18} aria-hidden />
        </span>
      </a>
    </section>
  );
}
