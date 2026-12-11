"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type TypeCycleProps = {
  words: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  holdTime?: number;
};

// Typewriter that types a word, holds, deletes it, and moves to the next.
export default function TypeCycle({
  words,
  typingSpeed = 65,
  deletingSpeed = 35,
  holdTime = 2000,
}: TypeCycleProps) {
  const reduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const word = words[wordIndex];

    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), holdTime);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            deleting
              ? word.slice(0, text.length - 1)
              : word.slice(0, text.length + 1)
          );
        },
        deleting ? deletingSpeed : typingSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typingSpeed, deletingSpeed, holdTime, reduceMotion]);

  if (reduceMotion) {
    return <span className="text-accent">{words[0]}</span>;
  }

  return (
    <span aria-label={words.join(", ")}>
      <span className="text-accent">{text}</span>
      <span
        aria-hidden
        className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] animate-pulse bg-accent"
      />
    </span>
  );
}
