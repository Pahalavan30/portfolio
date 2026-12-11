"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { LINKS } from "@/lib/data";

const SOCIALS = [
  { label: "LinkedIn", href: LINKS.linkedin, icon: Linkedin },
  { label: "GitHub", href: LINKS.github, icon: Github },
  { label: "Email", href: `mailto:${LINKS.email}`, icon: Mail },
];

// Live Melbourne clock — starts empty so the server and client render the
// same thing (no hydration mismatch), then ticks after mount.
function MelbourneTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-AU", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "Australia/Melbourne",
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;
  return <span suppressHydrationWarning> · {time} local</span>;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (e.g. non-secure context) — mailto link still works.
    }
  }

  return (
    <footer id="contact" className="relative scroll-mt-24 overflow-hidden">
      {/* Soft accent glow behind the closing statement (pre-blurred gradient) */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[-120px] h-[560px] w-[900px] -translate-x-1/2 [background:radial-gradient(closest-side,rgba(45,212,191,0.09),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-10 pt-28 md:pt-40">
        <Reveal className="text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-accent">
            05 · Contact
          </p>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-medium tracking-tight text-fg md:text-6xl">
            Let&apos;s build something{" "}
            <span className="text-accent">with data</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-muted">
            I&apos;m actively looking for data analyst and data science
            internships in Melbourne. If you think I&apos;d be a good fit,
            or just want to talk data, my inbox is open.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={copyEmail}
            className="group inline-flex items-center gap-3 rounded-full border border-line bg-surface px-6 py-3.5 font-display text-base text-fg transition-all duration-300 hover:border-accent/50 hover:shadow-glow-sm md:text-lg"
            aria-live="polite"
          >
            {LINKS.email}
            <span className="text-muted transition-colors group-hover:text-accent">
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="block text-accent"
                  >
                    <Check size={17} aria-label="Copied" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="block"
                  >
                    <Copy size={17} aria-label="Copy email address" />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </button>
        </Reveal>

        <Reveal delay={0.25} className="mt-10 flex justify-center gap-5">
          {SOCIALS.map((social) => (
            <Magnetic key={social.label} strength={0.35}>
              <a
                href={social.href}
                aria-label={social.label}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-muted transition-all duration-300 hover:border-accent/50 hover:text-accent hover:shadow-glow-sm"
              >
                <social.icon size={19} />
              </a>
            </Magnetic>
          ))}
        </Reveal>

        <div className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-muted md:flex-row">
          <p>© {new Date().getFullYear()} Pahalavan Kandeepan</p>
          <p>
            Designed in Melbourne
            <MelbourneTime /> · Built with{" "}
            <span className="text-fg/80">Next.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
