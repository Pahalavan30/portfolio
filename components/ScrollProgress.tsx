"use client";

import { motion, useScroll, useSpring } from "framer-motion";

// Thin reading-progress bar pinned above the nav.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-accent-dim via-accent to-accent-bright"
      style={{ scaleX }}
    />
  );
}
