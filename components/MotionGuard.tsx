"use client";

import { useEffect } from "react";

// Watchdog: JS-driven entrance animations (Framer Motion) start content at
// opacity 0. If those animations can't run in this browser — stalled
// animation frames, throttled tab, anything — the page would stay invisible.
// So: once the page is visible, wait 1.5s and check a known animated element;
// if it's still fully transparent, add a class that forces everything shown.
export default function MotionGuard() {
  // Easter egg for anyone who opens DevTools.
  useEffect(() => {
    console.log(
      "%c lavan.k %c Curious about the code? Let's talk — pahalavankandeepan@gmail.com",
      "background:#2DD4BF;color:#0A0A0B;font-weight:700;padding:2px 6px;border-radius:3px",
      "color:#9B9BA4"
    );
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    function arm() {
      timer = setTimeout(() => {
        const probe = document.querySelector("h1");
        if (probe && getComputedStyle(probe).opacity === "0") {
          document.documentElement.classList.add("no-anim");
        }
      }, 1500);
    }

    function onVisibilityChange() {
      if (document.visibilityState === "visible") {
        document.removeEventListener("visibilitychange", onVisibilityChange);
        arm();
      }
    }

    // Don't run the check while the tab is backgrounded — browsers pause
    // animations there legitimately, and we'd get a false positive.
    if (document.visibilityState === "visible") {
      arm();
    } else {
      document.addEventListener("visibilitychange", onVisibilityChange);
    }

    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return null;
}
