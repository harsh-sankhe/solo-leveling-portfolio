"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/resume";
import { Button } from "@/components/ui/button";
import { ParticleField } from "@/components/particle-field";
import { CursorGlow } from "@/components/cursor-glow";
import { SectionEyebrow } from "@/components/section-eyebrow";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28"
    >
      <div className="absolute inset-0 grid-backdrop" aria-hidden="true" />
      <div className="absolute inset-0 bg-radial-fade" aria-hidden="true" />
      <ParticleField />
      <CursorGlow />
      <div
        className="absolute inset-0 noise-overlay"
        aria-hidden="true"
      />

      <motion.div
        className="shell relative z-10"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={item}>
          <SectionEyebrow path="~/harsh-sankhe --status online" />
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-7 max-w-4xl text-fluid-hero font-display font-medium leading-[1.02] tracking-tight text-ink"
        >
          <span className="text-gradient">Harsh Sankhe</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl font-display text-xl text-ink-muted sm:text-2xl"
        >
          Computer Engineering Student at VJTI
        </motion.p>

        <motion.p
          variants={item}
          className="mt-4 max-w-lg text-balance text-base leading-relaxed text-ink-muted sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Button
            size="default"
            variant="primary"
            onClick={() =>
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            View Projects
            <ArrowUpRight className="h-4 w-4" />
          </Button>
          <Button
            size="default"
            variant="secondary"
            onClick={() => window.open(profile.resumeFile, "_blank")}
          >
            Download Resume
          </Button>
          <Button
            size="icon"
            variant="secondary"
            onClick={() => window.open(profile.github, "_blank")}
            aria-label="GitHub"
          >
            <Github className="h-[18px] w-[18px]" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            onClick={() => window.open(profile.linkedin, "_blank")}
            aria-label="LinkedIn"
          >
            <Linkedin className="h-[18px] w-[18px]" />
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <span className="font-mono text-[0.7rem] tracking-[0.25em] text-ink-dim">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-ink-dim" />
        </motion.div>
      </motion.div>
    </section>
  );
}
