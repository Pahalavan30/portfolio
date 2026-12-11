"use client";

import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import ProjectVisual from "./ProjectVisual";
import { PROJECTS } from "@/lib/data";

export default function Projects() {
  return (
    <section aria-label="More projects" className="pb-28 pt-16 md:pb-40 md:pt-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.08} className="h-full">
              <TiltCard className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-all duration-300 group-hover/tilt:-translate-y-1 group-hover/tilt:border-accent/40 group-hover/tilt:shadow-glow-sm">
                  {project.image ? (
                    <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-xl border border-line bg-base/70">
                      <Image
                        src={project.image}
                        alt={`Screenshot of ${project.title}`}
                        fill
                        sizes="(min-width: 768px) 540px, 100vw"
                        className="object-cover object-top transition-transform duration-500 ease-out-expo group-hover/tilt:scale-[1.04]"
                      />
                    </div>
                  ) : (
                    <ProjectVisual kind={project.visual} />
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-medium text-fg transition-colors duration-200 group-hover/tilt:text-accent">
                      {project.title}
                    </h3>
                    <div className="mt-1 flex shrink-0 items-center gap-3 text-muted">
                      <a
                        href={project.github || "#"}
                        aria-label={`${project.title} on GitHub`}
                        className="transition-colors duration-200 hover:text-accent"
                        {...(project.github
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        <Github size={18} />
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          aria-label={`${project.title} live demo`}
                          className="transition-colors duration-200 hover:text-accent"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ArrowUpRight size={18} />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 text-xs text-fg/75"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
