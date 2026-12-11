"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Custom cursor: a precise teal dot plus a spring-trailing ring that expands
// over interactive elements. Only activates on fine-pointer devices, and
// never on reduced-motion setups — everyone else keeps the native cursor.
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 400, damping: 35, mass: 0.7 });
  const ringY = useSpring(y, { stiffness: 400, damping: 35, mass: 0.7 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor");

    function onMove(e: MouseEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as Element | null;
      setHovering(!!target?.closest?.("a, button, [role='button']"));
    }
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      document.documentElement.classList.remove("custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[120] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Trailing ring */}
      <motion.div
        className="absolute left-0 top-0 h-9 w-9 rounded-full border"
        style={{ x: ringX, y: ringY, marginLeft: -18, marginTop: -18 }}
        animate={{
          scale: pressed ? 0.8 : hovering ? 1.7 : 1,
          borderColor: hovering
            ? "rgba(45,212,191,0.65)"
            : "rgba(45,212,191,0.35)",
          backgroundColor: hovering
            ? "rgba(45,212,191,0.08)"
            : "rgba(45,212,191,0)",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 22 }}
      />
      {/* Precise dot */}
      <motion.div
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent"
        style={{ x, y, marginLeft: -3, marginTop: -3 }}
      />
    </div>
  );
}
