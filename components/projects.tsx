"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/resume";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="shell">
        <Reveal>
          <SectionEyebrow path="~/projects" />
          <h2 className="mt-5 max-w-2xl text-fluid-h2 font-display font-medium leading-tight tracking-tight text-ink">
            Selected <span className="text-ink-muted">work.</span>
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <article className="group relative overflow-hidden rounded-3xl border border-line bg-navy/30 shadow-panel backdrop-blur-xl transition-all duration-500 ease-cinematic hover:border-white/[0.14]">
                <div
                  className={cn(
                    "pointer-events-none absolute -top-24 h-64 w-64 rounded-full opacity-0 blur-[100px] transition-opacity duration-700 group-hover:opacity-100",
                    i % 2 === 0
                      ? "right-0 bg-accent-blue/30"
                      : "left-0 bg-accent-violet/25"
                  )}
                  aria-hidden="true"
                />

                <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs text-ink-dim">
                        {project.period}
                      </span>
                      <span className="font-mono text-xs text-ink-dim">
                        {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-medium leading-tight text-ink sm:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-ink-muted">
                      {project.tagline}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-line bg-white/[0.025] px-3 py-1.5 font-mono text-xs text-ink-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <motion.div
                      whileHover={{ x: 3 }}
                      className="mt-8 inline-block"
                    >
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => window.open(project.href, "_blank")}
                      >
                        View on GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Button>
                    </motion.div>
                  </div>

                  <ul className="flex flex-col gap-4 border-t border-line-soft pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                    {project.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-accent-blue-soft" />
                        <span className="text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
