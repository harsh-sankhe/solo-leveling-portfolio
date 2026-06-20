"use client";

import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/section-eyebrow";
import { Reveal } from "@/components/reveal";
import { skillCategories } from "@/data/resume";

export function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="shell">
        <Reveal>
          <SectionEyebrow path="~/skills" />
          <h2 className="mt-5 max-w-2xl text-fluid-h2 font-display font-medium leading-tight tracking-tight text-ink">
            A toolkit built for{" "}
            <span className="text-ink-muted">research and production.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <Reveal key={cat.label} delay={i * 0.06}>
              <div className="glass-panel card-hover group h-full p-6 sm:p-7">
                <p className="font-mono text-xs text-ink-dim">{cat.path}</p>
                <h3 className="mt-3 font-display text-lg font-medium text-ink">
                  {cat.label}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="rounded-lg border border-line bg-white/[0.025] px-3 py-1.5 text-sm text-ink-muted transition-colors duration-300 group-hover:border-white/[0.1] hover:!border-accent-blue/40 hover:!text-ink"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
